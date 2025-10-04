import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllFarmers, saveDistributorBatch } from "../../utils/Storage";
export default function DistributorEntry() {
  const navigate = useNavigate();
  const [farmers, setFarmers] = useState([]);
  const [selectedFarmer, setSelectedFarmer] = useState("");
  const [formData, setFormData] = useState({
    distributorName: "",
    batchName: "",
    quantity: "",
    price: "",
  });


  useEffect(() => {
    // Load all registered farmers
    setFarmers(getAllFarmers());
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedFarmer) {
      alert("Please select a farmer before proceeding.");
      return;
    }

    const farmerData = farmers.find(f => f.id === selectedFarmer);
    const batch = {
      ...formData,
      farmerId: farmerData.id,
      farmerName: farmerData.farmName,
      createdAt: new Date().toISOString(),
    };

    saveDistributorBatch(batch);
    alert("Distributor batch saved successfully!");

    setFormData({ distributorName: "", batchName: "", quantity: "", price: "" });
    setSelectedFarmer("");
    navigate("/distributor"); // redirect back
  };

  return (
    <div className="farmer-container">
      <div className="farmer-card">
        <h2>Create Distributor Batch</h2>
        <p>Link batches to a farmer and set quantity and price.</p>
        <form onSubmit={handleSubmit}>
          <label>Distributor Name</label>
          <input
            type="text"
            name="distributorName"
            value={formData.distributorName}
            onChange={handleChange}
            required
          />

          <label>Batch Name</label>
          <input
            type="text"
            name="batchName"
            value={formData.batchName}
            onChange={handleChange}
            required
          />

          <label>Quantity</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
          />

          <label>Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <label>Select Farmer</label>
          <select
            value={selectedFarmer}
            onChange={(e) => setSelectedFarmer(e.target.value)}
            required
          >
            <option value="">-- Select Farmer --</option>
            {farmers.map((farmer) => (
              <option key={farmer.id} value={farmer.id}>
                {farmer.farmName} ({farmer.ownerName})
              </option>
            ))}
          </select>

          <div className="actions-row">
            <button type="submit">Save Batch</button>
            <button type="button" className="btn-ghost" onClick={() => { setFormData({ distributorName: "", batchName: "", quantity: "", price: "" }); setSelectedFarmer(""); }}>
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
