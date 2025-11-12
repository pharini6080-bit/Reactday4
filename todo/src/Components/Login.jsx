import React, { useState } from "react";

export default function Login({ setUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (username === "Harini" && password === "1234") {
      setUser({ name: username });
    } else {
      alert("Invalid username or password!");
    }
  };

  return (
    <div className="login-container">
    <h2>Login</h2>
    <input
      type="text" placeholder="Username" value={username}onChange={(e) => setUsername(e.target.value)}
    />
    <input
      type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
    /><br></br><br></br>
    <button onClick={handleLogin}>Login</button>
    </div>
  );
}
