import { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../styles/Login.css';
import '../styles/App.css';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!email || !password) {
      setErrorMsg("Both fields are required.");
      return;
    }

    try {
      const response = await fetch("http://4.237.58.241:3000/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Login failed");
      }

      const { bearerToken, refreshToken } = await response.json();
      localStorage.setItem("bearer", bearerToken.token);
      localStorage.setItem("refresh", refreshToken.token);
      localStorage.setItem("email", email);

      navigate("/movies");
    } catch (err) {
      console.warn("Login error:", err.message);
      setErrorMsg("Login failed. Please check your email and password.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
        {errorMsg && <p className="error-message">{errorMsg}</p>}
        <p className="message">
          Don't have an account <a href="/register">Register</a>
        </p>
      </div>
    </div>
  );
}