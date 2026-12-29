from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"], allow_origin_regex=r"https://campuscycle-frontend.*\.onrender\.com", allow_methods=["*"], allow_headers=["*"])
@app.get("/api/health")
def health():
    return {"status": "ok"}
from dashboard import router as dashboard_router
app.include_router(dashboard_router)
from rag import router as rag_router
app.include_router(rag_router)
from predict import router as predict_router
app.include_router(predict_router)