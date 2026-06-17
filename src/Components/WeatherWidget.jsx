import React, { useEffect, useState } from "react";

function WeatherWidget({ city }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = "a9d5bda62bba7cb08c8c4878b88fd644";

  useEffect(() => {
    if (!city) return;

    const fetchWeather = async () => {
      setLoading(true);

      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        if (data.cod !== 200) {
          setWeather(null);
          return;
        }

        setWeather(data);
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    };

    fetchWeather();
  }, [city]);

  if (loading) {
    return <h3>Loading...</h3>;
  }

  if (!weather) {
    return <h3>Search a city</h3>;
  }
return (
  <div className="weather-main">
    <div className="weather-header">
      <div>
        <h2>{weather.name}</h2>
        <p>{weather.weather[0].description}</p>
      </div>

      <img
        className="weather-icon"
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
        alt="weather"
      />
    </div>

    <div className="weather-temp">
      {Math.round(weather.main.temp)}°
    </div>

    <div className="weather-grid">

      <div className="detail-card">
        <h4>💧 Humidity</h4>
        <p>{weather.main.humidity}%</p>
      </div>

      <div className="detail-card">
        <h4>🌬 Wind</h4>
        <p>{weather.wind.speed} m/s</p>
      </div>

      <div className="detail-card">
        <h4>🌡 Feels Like</h4>
        <p>{Math.round(weather.main.feels_like)}°C</p>
      </div>

      <div className="detail-card">
        <h4>📊 Pressure</h4>
        <p>{weather.main.pressure} hPa</p>
      </div>

      <div className="detail-card">
        <h4>🌅 Sunrise</h4>
        <p>
          {new Date(
            weather.sys.sunrise * 1000
          ).toLocaleTimeString()}
        </p>
      </div>

      <div className="detail-card">
        <h4>🌇 Sunset</h4>
        <p>
          {new Date(
            weather.sys.sunset * 1000
          ).toLocaleTimeString()}
        </p>
      </div>

    </div>
  </div>
);
}

export default WeatherWidget;