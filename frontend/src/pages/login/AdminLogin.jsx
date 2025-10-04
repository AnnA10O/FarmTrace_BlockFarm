import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // For now, simple hardcoded admin login
    if (formData.username === "admin" && formData.password === "admin123") {
      localStorage.setItem("currentUser", JSON.stringify({ role: "admin", user: { username: "admin" } }));
      navigate("/admin");
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <div className="farmer-container">
      <div className="farmer-card">
        <h2>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <label>Username</label>
          <input type="text" name="username" value={formData.username} onChange={handleChange} required />

          <label>Password</label>
          <input type="password" name="password" value={formData.password} onChange={handleChange} required />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
