import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");

  const years = ["2000", "2001", "2002"];
  const months = ["Janvier", "Février", "Mars"];

  const goBack = useNavigate();

  // Weather-inspired color palette and animated styles
  const containerStyle = {
    minHeight: "100vh",
    background: "linear-gradient(120deg, #89f7fe 0%, #66a6ff 100%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    animation: "gradientShift 10s ease infinite",
  };

  const formStyle = {
    border: "none",
    padding: "24px",
    width: "340px",
    borderRadius: "16px",
    background: "rgba(255, 255, 255, 0.25)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 32px rgba(31, 38, 135, 0.37)",
    animation: "fadeIn 1.2s ease-out",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    border: "1px solid rgba(255,255,255,0.5)",
    borderRadius: "8px",
    background: "rgba(255,255,255,0.2)",
    color: "#fff",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  };

  const selectStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    border: "1px solid rgba(255,255,255,0.5)",
    borderRadius: "8px",
    background: "rgba(255,255,255,0.2)",
    color: "#fff",
    fontWeight: "bold",
    transition: "all 0.3s ease",
  };

  const buttonStyle = {
    width: "100%",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const backButtonStyle = {
    marginTop: "16px",
    padding: "8px 16px",
    border: "none",
    borderRadius: "8px",
    background: "rgba(255,255,255,0.3)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "background 0.3s ease",
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Nom: ${nom} - Prénom: ${prenom} - Email: ${email}`);
  };

  return (
    <div style={containerStyle}>
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          input:focus, select:focus {
            outline: none;
            border-color: #fff;
            box-shadow: 0 0 8px rgba(255,255,255,0.8);
          }
          button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 16px rgba(0,0,0,0.2);
          }
          button:active {
            transform: translateY(0);
          }
        `}
      </style>

      <h2 style={{ color: "#fff", marginBottom: "24px", animation: "fadeIn 1s ease-out" }}>
        Formulaire Profil
      </h2>

      <form onSubmit={handleSubmit} style={formStyle}>
        <input
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          style={inputStyle}
        />
        <input
          placeholder="Prénom"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          style={inputStyle}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <select style={selectStyle}>
          {years.map((y, i) => (
            <option key={i} value={y} style={{ color: "#000" }}>
              {y}
            </option>
          ))}
        </select>

        <select style={selectStyle}>
          {months.map((m, i) => (
            <option key={i} value={m} style={{ color: "#000" }}>
              {m}
            </option>
          ))}
        </select>

        <button type="submit" style={buttonStyle}>
          Envoyer
        </button>
      </form>

      <button onClick={() => goBack("/")} style={backButtonStyle}>
        Retour
      </button>
    </div>
  );
}

export default Profile;
