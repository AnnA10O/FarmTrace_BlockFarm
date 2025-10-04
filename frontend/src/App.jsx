import { useState } from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import "./styles/App.css";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import QRdashboard from "./pages/QRdashboard";

// Admin
import AdminLogin from "./pages/login/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";


// Farmer
import FarmerLogin from "./pages/login/FarmerLogin";     
import ProductEntry from "./pages/Product-details/ProductEntry";

// Distributor
import Distributor from "./pages/Distributor";           
import DistributorLogin from "./pages/login/DistributorLogin.jsx"; 
import DistributorEntry from "./pages/Product-details/DistributorEntry";

// Retailer
import Retailer from "./pages/Retailer";           
import RetailerLogin from "./pages/login/RetailerLogin"; 
import RetailerEntry from "./pages/Product-details/RetailerEntry";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <NavBar />
      <main className="main-control">
        <Routes>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Farmer Routes */}
          <Route path="/farmer" element={<Navigate to="/farmer/login" replace />} />
          <Route path="/farmer/login" element={<FarmerLogin />} />
          <Route path="/farmer/product-entry" element={<ProductEntry />} />

          {/* Distributor Routes */}
          <Route path="/distributor" element={<Navigate to="/distributor/login" replace />} />
          <Route path="/distributor/login" element={<DistributorLogin />} />
          <Route path="/distributor/entry" element={<DistributorEntry />} />

          {/* Retailer Routes */}
          <Route path="/retailer" element={<Navigate to="/retailer/login" replace />} />
          <Route path="/retailer/login" element={<RetailerLogin />} />
          <Route path="/retailer/entry" element={<RetailerEntry />} />

          {/* Admin Routes */}
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />


          {/* QR Scanner */}
          <Route path="/scan" element={<QRdashboard />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
