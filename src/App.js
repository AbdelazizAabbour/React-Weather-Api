import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import WeatherSearch from "./components/WeatherSearch";
import AxiosClassExample from "./components/AxiosClassExample";

function App() {
  return (
    <div className="container">
      <Navbar />

      <Routes>
        <Route path="/" element={<WeatherSearch />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/axios" element={<AxiosClassExample />} />
      </Routes>
    </div>
  );
}

export default App;
