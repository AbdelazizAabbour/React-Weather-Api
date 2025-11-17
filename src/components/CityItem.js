import React, { Component } from "react";

class CityItem extends Component {
  render() {
    const { name, country, latitude, longitude } = this.props.city;
    const containerStyle = {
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
    };
    const labelStyle = { margin: "4px 0" };

    return (
      <div style={containerStyle}>
        <p style={labelStyle}><strong>Ville :</strong> {name}</p>
        <p style={labelStyle}><strong>Pays :</strong> {country}</p>
        <p style={labelStyle}><strong>Latitude :</strong> {latitude}</p>
        <p style={labelStyle}><strong>Longitude :</strong> {longitude}</p>
      </div>
    );
  }
}

export default CityItem;
