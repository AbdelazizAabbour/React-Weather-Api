import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const goHome = useNavigate();
  const [hue, setHue] = useState(200);

  // Weather color cycle animation
  useEffect(() => {
    const interval = setInterval(() => {
      setHue((h) => (h + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const navStyle = {
    padding: "12px 16px",
    display: "flex",
    gap: "16px",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #ddd",
    marginBottom: "20px",
    borderRadius: "8px",
    background: `linear-gradient(90deg, hsl(${hue}, 70%, 60%), hsl(${(hue + 40) % 360}, 70%, 60%))`,
    transition: "background 0.3s ease",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  };

  const linkStyle = {
    color: "#fff",
    textDecoration: "none",
    fontWeight: 600,
    padding: "6px 10px",
    borderRadius: "6px",
    background: "rgba(255,255,255,0.2)",
    backdropFilter: "blur(4px)",
    transition: "transform 0.2s ease, background 0.2s ease"
  };

  const hoverLink = (e) => {
    e.target.style.transform = "scale(1.05)";
    e.target.style.background = "rgba(255,255,255,0.35)";
  };

  const leaveLink = (e) => {
    e.target.style.transform = "scale(1)";
    e.target.style.background = "rgba(255,255,255,0.2)";
  };

  const buttonStyle = {
    padding: "6px 10px",
    border: "none",
    borderRadius: "6px",
    background: "rgba(255,255,255,0.9)",
    color: "#333",
    fontWeight: 600,
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease"
  };

  const hoverButton = (e) => {
    e.target.style.transform = "scale(1.05)";
    e.target.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)";
  };

  const leaveButton = (e) => {
    e.target.style.transform = "scale(1)";
    e.target.style.boxShadow = "none";
  };

  return (
    <nav style={navStyle}>
      <Link
        to="/"
        style={linkStyle}
        onMouseEnter={hoverLink}
        onMouseLeave={leaveLink}
      >
        🌤️ Weather
      </Link>
      <Link
        to="/profile"
        style={linkStyle}
        onMouseEnter={hoverLink}
        onMouseLeave={leaveLink}
      >
        👤 Profil
      </Link>
      <Link
        to="/axios"
        style={linkStyle}
        onMouseEnter={hoverLink}
        onMouseLeave={leaveLink}
      >
        ⚙️ Axios
      </Link>

      <div style={{ marginLeft: "auto" }}>
        <button
          onClick={() => goHome("/")}
          style={buttonStyle}
          onMouseEnter={hoverButton}
          onMouseLeave={leaveButton}
        >
          🏠 Home
        </button>
      </div>
    </nav>
  );
}
