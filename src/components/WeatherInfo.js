import React from "react";

function WeatherInfo({ weather }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      marginTop: "20px",
      background: "linear-gradient(to right, #526de5ff, #010f51ff)",
      borderRadius: "8px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      fontSize: "16px",
      color: "#ffffffff",
      fontFamily: "Arial, sans-serif",
      width: "90%",
      maxWidth: "350px",
      margin: "0 auto",
      marginBottom: "20px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      minHeight: "200px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      "@media (maxWidth: 768px)": {
      maxWidth: "60%",
      fontSize: "10px",
      padding: "8px"
      }
    }}>
      <p><strong>Température :</strong> {weather.temperature} °C</p>
      <p><strong>Vent :</strong> {weather.windspeed} km/h</p>
    </div>
  );
}

export default WeatherInfo;
