import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();


 const handleLogin = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) throw new Error("Invalid credentials");
    const data = await res.json();

localStorage.setItem("token", data.token);
localStorage.setItem("role", data.role);
localStorage.setItem("userId", data.userId);
localStorage.setItem("name", data.name);



    if (data.role === "ADMIN") navigate("/admin-dashboard");
    else if (data.role === "DOCTOR") navigate("/doctor-dashboard");
    else navigate("/patient-dashboard");
  } catch (err) {
    setError("Invalid email or password");
  }
};


  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">ClinicCare Login</h2>
        <p className="login-subtitle">Welcome back! Please log in</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn-login">
            Login
          </button>
        </form>

        <div className="login-footer">
          <p>Forgot password?</p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
