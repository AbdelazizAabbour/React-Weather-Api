import React, { Component } from "react";
import axios from "axios";

const styles = {
  container: {
    padding: "2rem",
    background: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
    borderRadius: "1rem",
    boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
    backdropFilter: "blur(4px)",
    border: "1px solid rgba(255, 255, 255, 0.18)",
    animation: "fadeIn 1s ease-in-out",
    color: "#fff",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    margin: 0,
    paddingBottom: "0.5rem",
    borderBottom: "2px solid rgba(255,255,255,0.5)",
    animation: "slideDown 0.8s ease-out",
  },
  temp: {
    marginTop: "1rem",
    fontSize: "1.5rem",
    animation: "pulse 2s infinite",
  },
  usersTitle: {
    marginTop: "2rem",
    animation: "fadeIn 1.2s ease-in-out",
  },
  userList: {
    listStyle: "none",
    padding: 0,
    marginTop: "1rem",
  },
  userItem: {
    background: "rgba(255,255,255,0.2)",
    margin: "0.5rem 0",
    padding: "0.5rem 1rem",
    borderRadius: "0.5rem",
    animation: "popIn 0.6s ease-out forwards",
    opacity: 0,
    transform: "translateY(20px)",
  },
};

const keyframes = `
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slideDown {
  from { transform: translateY(-20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}
@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}
@keyframes popIn {
  to { opacity: 1; transform: translateY(0); }
}
`;

class AxiosClassExample extends Component {
  state = {
    temp: null,
    users: [],
  };

  componentDidMount() {
    // exemple météo
    axios
      .get("https://api.open-meteo.com/v1/forecast?latitude=33.6&longitude=-7.6&current_weather=true")
      .then((res) => {
        this.setState({ temp: res.data.current_weather.temperature });
      })
      .catch((err) => console.error(err));

    // exemple users
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        this.setState({ users: res.data.slice(0, 5) });
      })
      .catch((err) => console.error(err));
  }

  componentWillUnmount() {
    // cleanup si besoin
  }

  render() {
    const { temp, users } = this.state;
    return (
      <>
        <style>{keyframes}</style>
        <div style={styles.container}>
          <h2 style={styles.title}>Exemple Class + Axios + LifeCycle</h2>
          <h3 style={styles.temp}>
            Température approximative : {temp !== null ? `${temp}°C` : "Chargement..."}
          </h3>

          <h4 style={styles.usersTitle}>Utilisateurs (exemple) :</h4>
          <ul style={styles.userList}>
            {users.map((u, i) => (
              <li
                key={u.id}
                style={{
                  ...styles.userItem,
                  animationDelay: `${i * 0.1}s`,
                }}
              >
                {u.name}
              </li>
            ))}
          </ul>
        </div>
      </>
    );
  }
}

export default AxiosClassExample;
