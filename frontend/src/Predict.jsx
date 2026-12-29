import { useState } from "react";

const start = { when: "2012-07-10T17:00", season: 3, weather: 1, holiday: 0, workingday: 1, temp: 30, humidity: 50, windspeed: 10 };
const choices = {
  season: [[1, "Spring"], [2, "Summer"], [3, "Fall"], [4, "Winter"]],
  weather: [[1, "Clear"], [2, "Cloudy"], [3, "Light rain/snow"], [4, "Heavy rain/snow"]],
  holiday: [[0, "No"], [1, "Yes"]],
  workingday: [[1, "Yes"], [0, "No"]],
};

export default function Predict({ api }) {
  const [form, setForm] = useState(start);
  const [result, setResult] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function predict() {
    setResult("Predicting...");
    try {
      const res = await fetch(`${api}/api/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setResult(`Predicted rentals in that hour: ${data.predicted_rentals}`);
    } catch {
      setResult("Prediction failed. Check the values.");
    }
  }

  return (
    <section>
      <h2>Predict demand</h2>
      <div className="row">
        {Object.keys(start).map((name) => (
          <label key={name}>{name}
            {choices[name] ? (
              <select name={name} value={form[name]} onChange={change}>
                {choices[name].map(([v, t]) => <option key={v} value={v}>{t}</option>)}
              </select>
            ) : (
              <input name={name} type={name === "when" ? "datetime-local" : "number"} value={form[name]} onChange={change} />
            )}
          </label>
        ))}
      </div>
      <button onClick={predict}>Predict</button>
      <p>{result}</p>
    </section>
  );
}
