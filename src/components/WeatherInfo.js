import React, { useState, useEffect } from "react";

export default function WeatherInfo({ weather }) {
  const [bgColor, setBgColor] = useState("#fff");

  // Déterminer la couleur selon la température
  useEffect(() => {
    if (weather.temperature <= 0) setBgColor("#b3e5fc");      // froid
    else if (weather.temperature <= 15) setBgColor("#81d4fa"); // frais
    else if (weather.temperature <= 25) setBgColor("#fff59d"); // doux
    else setBgColor("#ffccbc");                                // chaud
  }, [weather.temperature]);

  const cardStyle = {
    background: bgColor,
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    animation: "fadeIn 0.8s ease-in-out",
    transition: "background 0.5s ease",
  };

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div style={cardStyle}>
        <h3>🌡️ Température : {weather.temperature}°C</h3>
        <h4>💨 Vent : {weather.windspeed} km/h</h4>
      </div>
    </>
  );
}
