import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

export default function App() {
  const [status, setStatus] = useState("checking...");

  useEffect(() => {
    fetch(`${API}/api/health`)
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("not connected"));
  }, []);

  return (
    <main>
      <h1>CampusCycle</h1>
      <p>Backend status: {status}</p>
    </main>
  );
}