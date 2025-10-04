import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveRetailerData, validateRetailerLogin } from "../../utils/Storage.js";
import "../../styles/Farmer.css";

export default function RetailerLogin() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: "", shopName: "", mobileNumber: "" });
  const [msg, setMsg] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleRegister(e) {
    e.preventDefault();
    const res = saveRetailerData(form);
    if (res && res.error) {
      setMsg(res.error);
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify({ role: "retailer", user: res }));
    navigate("/retailer/entry");
  }

  function handleLogin(e) {
    e.preventDefault();
    const found = validateRetailerLogin(form);
    if (!found) {
      setMsg("No retailer found with provided credentials");
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify({ role: "retailer", user: found }));
    navigate("/retailer/entry");
  }

  return (
    <div className="farmer-container">
      <div className="farmer-card">
        <h2>{isLogin ? "Retailer Login" : "Retailer Register"}</h2>
        <p>Access retailer tools to record purchases and inventory.</p>

        <form onSubmit={isLogin ? handleLogin : handleRegister}>
          <label>Name</label>
          <input name="name" value={form.name} onChange={handleChange} required />

          <label>Shop Name</label>
          <input name="shopName" value={form.shopName} onChange={handleChange} />

          <label>Mobile Number</label>
          <input name="mobileNumber" value={form.mobileNumber} onChange={handleChange} required />

          <div className="actions-row">
            <button type="submit">{isLogin ? "Login" : "Register"}</button>
            <button type="button" className="btn-ghost" onClick={() => setForm({ name: "", shopName: "", mobileNumber: "" })}>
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
