import Chat from "./Chat";
import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Predict from "./Predict.jsx";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";

const FILTERS = {
  year: { All: "", 2011: 2011, 2012: 2012 },
  season: { All: "", Spring: 1, Summer: 2, Fall: 3, Winter: 4 },
  workingday: { All: "", "Working day": 1, "Non-working day": 0 },
};

const box = { border: "1px solid #888", borderRadius: 8, padding: 16 };
const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginBottom: 16 };

function Chart({ title, data, type = "bar" }) {
  const Wrapper = type === "line" ? LineChart : BarChart;
  return (
    <div style={box}>
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={240}>
        <Wrapper data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip contentStyle={{ color: "#000" }} />
          {type === "line" ? <Line dataKey="rentals" stroke="#10b981" /> : <Bar dataKey="rentals" fill="#6366f1" />}
        </Wrapper>
      </ResponsiveContainer>
    </div>
  );
}

export default function App() {
  const [filters, setFilters] = useState({ year: "", season: "", workingday: "" });
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let current = true;
    const query = new URLSearchParams(Object.entries(filters).filter(([, v]) => v !== "")).toString();
    const get = (path) =>
      fetch(`${API}/api/${path}?${query}`).then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      });
    setError("");
    Promise.all([get("summary"), get("trends"), get("records")])
      .then(([summary, trends, records]) => current && setData({ summary, trends, records }))
      .catch(() => current && setError("Could not load data from the backend."));
    return () => { current = false; };
  }, [filters]);

  return (
    <main style={{ padding: 16 }}>
      <h1>CampusCycle</h1>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center", marginBottom: 16 }}>
        {Object.entries(FILTERS).map(([name, options]) => (
          <label key={name}>
            {name === "workingday" ? "Day type" : name}{" "}
            <select value={filters[name]} onChange={(e) => setFilters({ ...filters, [name]: e.target.value })}>
              {Object.entries(options).map(([label, value]) => (
                <option key={label} value={value}>{label}</option>
              ))}
            </select>
          </label>
        ))}
      </div>

      {error && <p>{error}</p>}
      {!data && !error && <p>Loading...</p>}
      {data && (
        <>
          <div style={grid}>
            <div style={box}>Total rentals<h2>{data.summary.total.toLocaleString()}</h2></div>
            <div style={box}>Average per hour<h2>{data.summary.average}</h2></div>
            <div style={box}>Peak hour<h2>{data.summary.peak_hour ?? "-"}:00</h2></div>
          </div>
          <div style={grid}>
            <Chart title="Average by hour" data={data.trends.by_hour} type="line" />
            <Chart title="Average by month" data={data.trends.by_month} />
            <Chart title="Average by weather (1 = clear)" data={data.trends.by_weather} />
          </div>
          <div style={{ ...box, overflowX: "auto" }}>
            <h3>Latest records</h3>
            <table style={{ width: "100%" }}>
              <thead><tr><th>Date and time</th><th>Temp</th><th>Humidity</th><th>Weather</th><th>Rentals</th></tr></thead>
              <tbody>
                {data.records.map((r) => (
                  <tr key={r.datetime}><td>{r.datetime}</td><td>{r.temp}</td><td>{r.humidity}</td><td>{r.weather}</td><td>{r.count}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
	<Predict api={import.meta.env.VITE_API_URL || "http://localhost:8000"} />
      <Chat />
    </main>
  );
}
