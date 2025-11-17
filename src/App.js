import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import CityItem from "./components/CityItem";
import WeatherInfo from "./components/WeatherInfo";
import "./App.css";
import LightRays from './components/LightRays';

function App() {
  const [cityData, setCityData] = useState(null);
  const [weather, setWeather] = useState(null);

  const formatCityName = (cityName) => {
    const trimmed = cityName.trim();
    if (trimmed.length === 0) return "";
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
  };

  const searchCity = async (cityName) => {
    const formattedName = formatCityName(cityName);

    if (!formattedName) {
      alert("Veuillez saisir un nom de ville");
      return;
    }

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${formattedName}`
      );
      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        alert("Ville introuvable");
        return;
      }

      const city = geoData.results[0];
      setCityData({
        name: city.name,
        country: city.country,
        latitude: city.latitude,
        longitude: city.longitude,
      });

      
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current_weather=true`
      );
      const weatherData = await weatherResponse.json();

      setWeather({
        temperature: weatherData.current_weather.temperature,
        windspeed: weatherData.current_weather.windspeed,
      });
    } catch (error) {
      console.error("Erreur API :", error);
      alert("Erreur lors de la récupération des données");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1
      style={{
        textAlign:"center",
        color:"#3047acff"
      }}
      
      >Weather Dashboard</h1>
      <SearchBar onSearch={searchCity} />
      {cityData && <CityItem city={cityData} />}
      {weather && <WeatherInfo weather={weather} />}

      

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <LightRays
    raysOrigin="top-center"
    raysColor="#00ffff"
    raysSpeed={1.5}
    lightSpread={0.8}
    rayLength={1.2}
    followMouse={true}
    mouseInfluence={0.1}
    noiseAmount={0.1}
    distortion={0.05}
    className="custom-rays"
  />
</div>
    </div>
  );
}

export default App;
