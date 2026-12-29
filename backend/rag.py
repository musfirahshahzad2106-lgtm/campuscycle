"""RAG assistant: POST /api/chat. Finds relevant text in kb_*.md, then asks Gemini."""
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from langchain_community.vectorstores import FAISS
from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from pydantic import BaseModel, Field

HERE = Path(__file__).parent
load_dotenv(HERE.parent / ".env")   # laptop; on Render use an environment variable
router = APIRouter()

CHAT_MODEL = "gemini-3.5-flash-lite"
EMBED_MODEL = "models/gemini-embedding-001"


class Question(BaseModel):
    question: str = Field(min_length=3, max_length=500)


@lru_cache
def index():
    """Split the documents into chunks, embed them and store them in FAISS (built once)."""
    splitter = RecursiveCharacterTextSplitter(chunk_size=600, chunk_overlap=80)
    texts, sources = [], []
    for path in sorted(HERE.glob("kb_*.md")):
        for chunk in splitter.split_text(path.read_text(encoding="utf-8")):
            texts.append(chunk)
            sources.append({"source": path.name})
    return FAISS.from_texts(texts, GoogleGenerativeAIEmbeddings(model=EMBED_MODEL), metadatas=sources)


@router.post("/api/chat")
def chat(body: Question):
    try:
        docs = index().similarity_search(body.question, k=4)
        context = "\n\n".join(f"[{d.metadata['source']}]\n{d.page_content}" for d in docs)
        prompt = ("You are the CampusCycle assistant. Answer only from the context. "
                  "If the answer is not there, say you do not know.\n\n"
                  f"Context:\n{context}\n\nQuestion: {body.question}")
        reply = ChatGoogleGenerativeAI(model=CHAT_MODEL).invoke(prompt)
    except Exception as error:
        print("RAG error:", error)
        raise HTTPException(503, "The assistant is unavailable. Check the backend logs.")
    return {"answer": str(reply.text),
            "sources": [{"source": d.metadata["source"], "excerpt": d.page_content[:160]} for d in docs]}
