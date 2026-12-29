import { useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [status, setStatus] = useState("");

  async function ask() {
    if (question.trim().length < 3) return;
    setStatus("Thinking...");
    setResult(null);
    try {
      const res = await fetch(`${API}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) throw new Error();
      setResult(await res.json());
      setStatus("");
    } catch {
      setStatus("The assistant could not answer. Please try again.");
    }
  }

  return (
    <div style={{ border: "1px solid #888", borderRadius: 8, padding: 16, marginTop: 16 }}>
      <h3>Ask the CampusCycle assistant</h3>
      <input value={question} onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && ask()} maxLength={500}
        placeholder="e.g. When is demand highest?" style={{ width: "70%", padding: 8 }} />{" "}
      <button onClick={ask} disabled={status === "Thinking..."} style={{ padding: 8 }}>Ask</button>
      {status && <p>{status}</p>}
      {result && (
        <>
          <p style={{ whiteSpace: "pre-wrap" }}>{result.answer}</p>
          <h4>Sources</h4>
          <ul style={{ textAlign: "left" }}>
            {result.sources.map((s, i) => (
              <li key={i}><b>{s.source}</b>: {s.excerpt}...</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
