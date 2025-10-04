import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveFarmerData, validateFarmerLogin } from "../../utils/Storage.js";
import "../../styles/Farmer.css";

export default function FarmerLogin() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ farmName: "", ownerName: "", mobileNumber: "" });
  const [msg, setMsg] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleRegister(e) {
    e.preventDefault();
    const res = saveFarmerData(form);
    if (res && res.error) {
      setMsg(res.error);
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify({ role: "farmer", user: res }));
    navigate("/farmer/product-entry");
  }

  function handleLogin(e) {
    e.preventDefault();
    const found = validateFarmerLogin(form);
    if (!found) {
      setMsg("No farmer found with provided credentials");
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify({ role: "farmer", user: found }));
    navigate("/farmer/product-entry");
  }

  return (
    <div className="farmer-container">
      <div className="farmer-card">
        <h2>{isLogin ? "Farmer Login" : "Farmer Register"}</h2>
        <p>Access or create your farmer profile to manage produce entries.</p>
        <form onSubmit={isLogin ? handleLogin : handleRegister}>
          <label>Farm Name</label>
          <input name="farmName" value={form.farmName} onChange={handleChange} required />

          <label>Owner Name</label>
          <input name="ownerName" value={form.ownerName} onChange={handleChange} required />

          <label>Mobile Number</label>
          <input name="mobileNumber" value={form.mobileNumber} onChange={handleChange} required />

          <div className="actions-row">
            <button type="submit">{isLogin ? "Login" : "Register"}</button>
            <button type="button" className="btn-ghost" onClick={() => setForm({ farmName: "", ownerName: "", mobileNumber: "" })}>
              Clear
            </button>
          </div>
        </form>

        {msg && <p style={{ color: "red" }}>{msg}</p>}

        <button
          onClick={() => {
            setIsLogin(!isLogin);
            setMsg("");
          }}
        >
          {isLogin ? "Switch to Register" : "Switch to Login"}
        </button>
      </div>
    </div>
  );
}
