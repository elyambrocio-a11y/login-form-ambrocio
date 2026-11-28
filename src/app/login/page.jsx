"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const validUsername = "admin";
  const validPassword = "12345";

  function handleLogin() {
    if (username === "" || password === "") {
      setError("Please fill in all fields.");
    } else if (username !== validUsername) {
      setError("Incorrect username.");
    } else if (password !== validPassword) {
      setError("Incorrect password.");
    } else {
      setError("");
      router.push("/profile");
    }
  }

  return (
    <div
      style={{
        backgroundColor: "#dbeafe",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h1> Login Form</h1>

        <label>Username:</label>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br />
        <br />

        <label>Password:</label>
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <br />

        <input
          type="checkbox"
          checked={showPassword}
          onChange={(e) => setShowPassword(e.target.checked)}
        />
        <label> Show Password</label>

        <br />
        <br />

        <button onClick={handleLogin}>Login</button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </div>
  );
}
