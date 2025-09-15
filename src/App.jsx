import React, { useState } from "react";
import "./index.css";

const API_KEY = "00e47546e2e24ae7a1e63710251509";
const BASE = "https://api.weatherapi.com/v1";

export default function App() {
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [data, setData] = useState(null);

  const fetchWeather = async () => {
    if (!q.trim()) {
      setErr("Please enter a city.");
      return;
    }
    setErr("");
    setLoading(true);
    setData(null);
    try {
      const res = await fetch(
        `${BASE}/current.json?key=${API_KEY}&q=${encodeURIComponent(q)}&aqi=no`
      );
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(`${res.status} ${txt}`);
      }
      const json = await res.json();
      setData(json);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  // Pick background based on condition
  const getBackground = () => {
    if (!data) return "default-bg";
    const text = data.current.condition.text.toLowerCase();
    if (text.includes("sun") || text.includes("clear")) return "sunny-bg";
    if (text.includes("cloud")) return "cloudy-bg";
    if (text.includes("rain") || text.includes("drizzle")) return "rainy-bg";
    if (text.includes("snow")) return "snowy-bg";
    if (text.includes("thunder")) return "storm-bg";
    return "default-bg";
  };

  return (
    <div className={`wrap ${getBackground()}`}>
      <div className="card glass fade-in">
        <h1 className="logo">🌍 Weather Now</h1>

        <div className="search">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchWeather()}
            placeholder="Enter city (e.g. Mumbai)"
          />
          <button onClick={fetchWeather}>Search</button>
        </div>

        {loading && <div className="status">☁ Loading…</div>}
        {err && <div className="status error">⚠ {err}</div>}

        {data && (
          <div className="result">
            <div className="loc">
              <h2>{data.location.name}, {data.location.country}</h2>
              <p>{data.location.localtime}</p>
            </div>

            <div className="main">
              <img
                src={data.current.condition.icon.startsWith("//")
                  ? "https:" + data.current.condition.icon
                  : data.current.condition.icon}
                alt={data.current.condition.text}
                className="weather-icon"
              />
              <div className="temp">
                <div className="deg">{Math.round(data.current.temp_c)}°C</div>
                <div className="cond">{data.current.condition.text}</div>
              </div>
            </div>

            <div className="extras">
              <div>🌡 Feels like: {Math.round(data.current.feelslike_c)}°C</div>
              <div>💨 Wind: {data.current.wind_kph} kph</div>
              <div>💧 Humidity: {data.current.humidity}%</div>
            </div>
          </div>
        )}

        <div className="foot">
          Powered By YashPetel
        </div>
      </div>
    </div>
  );
}
