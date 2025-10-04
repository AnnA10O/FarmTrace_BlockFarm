import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveDistributorData, validateDistributorLogin } from "../../utils/Storage.js";
import "../../styles/Farmer.css";

export default function DistributorLogin() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ distributorName: "", address: "", mobileNumber: "" });
  const [msg, setMsg] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleRegister(e) {
    e.preventDefault();
    const res = saveDistributorData(form);
    if (res && res.error) {
      setMsg(res.error);
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify({ role: "distributor", user: res }));
    navigate("/distributor/entry");
  }

  function handleLogin(e) {
    e.preventDefault();
    const found = validateDistributorLogin(form);
    if (!found) {
      setMsg("No distributor found with provided credentials");
      return;
    }
    localStorage.setItem("currentUser", JSON.stringify({ role: "distributor", user: found }));
    navigate("/distributor/entry");
  }

  return (
    <div className="farmer-container">
      <div className="farmer-card">
        <h2>{isLogin ? "Distributor Login" : "Distributor Register"}</h2>
        <p>Sign in or register to manage batches and logistics.</p>

        <form onSubmit={isLogin ? handleLogin : handleRegister}>
          <label>Distributor Name</label>
          <input
            name="distributorName"
            value={form.distributorName}
            onChange={handleChange}
            required
          />

          <label>Address</label>
          <input name="address" value={form.address} onChange={handleChange} />

          <label>Mobile Number</label>
          <input
            name="mobileNumber"
            value={form.mobileNumber}
            onChange={handleChange}
            required
          />

          <div className="actions-row">
            <button type="submit">{isLogin ? "Login" : "Register"}</button>
            <button type="button" className="btn-ghost" onClick={() => setForm({ distributorName: "", address: "", mobileNumber: "" })}>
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
