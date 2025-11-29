import React, { useEffect, useState } from "react";

const weatherColors = {
  sunny: "linear-gradient(135deg, #ffeaa7, #fdcb6e)",
  cloudy: "linear-gradient(135deg, #74b9ff, #0984e3)",
  rainy: "linear-gradient(135deg, #636e72, #2d3436)",
  snowy: "linear-gradient(135deg, #ddd, #b2bec3)",
  default: "linear-gradient(135deg, #dfe6e9, #b2bec3)"
};

export default function CityInfo({ city }) {
  const [weather, setWeather] = useState("default");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Simule une logique météo simple
    const randomWeather = Math.random();
    if (randomWeather < 0.25) setWeather("sunny");
    else if (randomWeather < 0.5) setWeather("cloudy");
    else if (randomWeather < 0.75) setWeather("rainy");
    else setWeather("snowy");

    setMounted(true);
  }, []);

  const cardStyle = {
    background: weatherColors[weather],
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    marginBottom: "8px",
    color: "#fff",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    transform: mounted ? "scale(1)" : "scale(0.95)",
    boxShadow: mounted ? "0 4px 12px rgba(0,0,0,0.15)" : "0 2px 6px rgba(0,0,0,0.1)"
  };

  return (
    <div style={cardStyle}>
      <h3>📍 {city.name}, {city.country}</h3>
      <p>Lat: {city.latitude}</p>
      <p>Lon: {city.longitude}</p>
    </div>
  );
}
