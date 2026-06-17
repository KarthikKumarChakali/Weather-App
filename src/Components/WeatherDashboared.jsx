import React, { useState } from "react";
import WeatherWidget from "./WeatherWidget";

function WeatherDashboard() {
  const [city, setCity] = useState(" ");
  const [search, setSearch] = useState("");

  return (
    <div className="dashboard">
      <div className="glass-card">
        <h1>🌤 Weather Dashboard</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Search city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setCity(search);
            }}
          />

          <button onClick={() => setCity(search)}>
            🔍
          </button>
        </div>

        <WeatherWidget city={city} />
      </div>
    </div>
  );
}

export default WeatherDashboard;