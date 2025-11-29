import React, { useState } from "react";
import axios from "axios";
import CityInfo from "./CityInfo";
import WeatherInfo from "./WeatherInfo";

function WeatherSearch() {
  const [cityData, setCityData] = useState(null);
  const [weather, setWeather] = useState(null);
  const [input, setInput] = useState("");

  const searchCity = async (cityName) => {
    try {
      const geo = await axios.get(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}`);

      const city = geo.data.results && geo.data.results[0];
      if (!city) {
        alert("Ville introuvable");
        return;
      }

      setCityData(city);

      const meteo = await axios.get("https://api.open-meteo.com/v1/forecast", {
        params: { latitude: city.latitude, longitude: city.longitude, current_weather: true },
      });

      setWeather(meteo.data.current_weather);
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la récupération des données");
    }
  };

  // Determine background gradient based on weather
  const getBackgroundStyle = () => {
    if (!weather) return { background: "linear-gradient(to right, #74b9ff, #0984e3)" };
    const temp = weather.temperature;
    if (temp >= 25) return { background: "linear-gradient(to right, #fdcb6e, #e17055)" }; // hot
    if (temp >= 15) return { background: "linear-gradient(to right, #00b894, #00cec9)" }; // mild
    if (temp >= 5) return { background: "linear-gradient(to right, #74b9ff, #0984e3)" }; // cool
    return { background: "linear-gradient(to right, #a29bfe, #6c5ce7)" }; // cold
  };

  return (
    <div
      style={{
        ...getBackgroundStyle(),
        minHeight: "100vh",
        padding: "2rem",
        color: "#fff",
        transition: "background 1s ease",
        animation: "fadeIn 1s ease",
      }}
    >
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes slideIn {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
          }
          .search-box {
            animation: slideIn 0.6s ease;
          }
          .city-card {
            animation: slideIn 0.8s ease;
          }
          .weather-card {
            animation: slideIn 1s ease;
          }
        `}
      </style>

      <h1 style={{ textAlign: "center", marginBottom: "2rem", fontSize: "2.5rem" }}>
        Recherche Météo
      </h1>

      <div
        className="search-box"
        style={{
          display: "flex",
          gap: "8px",
          marginBottom: "12px",
          justifyContent: "center",
        }}
      >
        <input
          placeholder="Chercher une ville..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && searchCity(input)}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            fontSize: "1rem",
          }}
        />
        <button
          onClick={() => searchCity(input)}
          style={{
            padding: "0.5rem 1.5rem",
            borderRadius: "8px",
            border: "none",
            backgroundColor: "#fff",
            color: "#2d3436",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "transform 0.2s ease",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          Chercher
        </button>
      </div>

      {cityData && (
        <div className="city-card">
          <CityInfo city={cityData} />
        </div>
      )}
      {weather && (
        <div className="weather-card">
          <WeatherInfo weather={weather} />
        </div>
      )}
    </div>
  );
}

export default WeatherSearch;
