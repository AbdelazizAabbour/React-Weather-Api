import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    onSearch(value);
    setValue(""); 
  };

  return (
    <div style={{ margin: "20px 0", display: "flex", justifyContent: "center" }}>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Entrez le nom de la ville"
        style={{ padding: "8px", width: "200px"
        , borderRadius: "4px", border: "1px solid #ccc", boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          fontSize: "16px", outline: "none", transition: "border-color 0.3s ease",
         }}
      />
      <button onClick={handleSearch} style={{ 
        marginLeft: "10px", padding: "8px 12px", 
        backgroundColor: "#fffafaff",
        color:"black", cursor: "pointer",
        borderRadius: "100px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        border: "1px solid #000000ff", fontWeight: "bold"
        }}>
        Chercher
      </button>
    </div>
  );
}

export default SearchBar;
