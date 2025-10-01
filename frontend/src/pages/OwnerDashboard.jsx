import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./OwnerDashboard.css";

export default function OwnerDashboard() {
  const owner = JSON.parse(localStorage.getItem("owner"));
  const navigate = useNavigate();

  const handleAddHostel = () => navigate("/hostelForm");
  const handleUpdateHostel = () => navigate("/hostelForm");
  const handleLogout = () => {
    localStorage.removeItem("owner");
    localStorage.removeItem("token");
    navigate("/login"); 
  };

  return (
    <div className="owner-dashboard">
      
      <nav className="dashboard-navbar">
        <div className="nav-left">
          <h1 className="nav-logo">CampusCrib</h1>
        </div>
        <div className="nav-right">
          <span className="nav-user">👤 {owner?.fullName || "Owner"}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </nav>

      {/* 🔹 Dashboard Content */}
      <div className="dashboard-wrapper">
        <motion.div
          className="dashboard-card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="owner-welcome">
            Welcome back, <span>{owner?.fullName || "Owner"}</span> 👋
          </h2>
          <p className="owner-subtext">
            Manage your hostels just like Amazon sellers manage their products.
          </p>

          {/* Grid Buttons */}
          <div className="btn-group">
            <motion.button
              className="dashboard-btn primary"
              onClick={handleAddHostel}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ➕ Add Hostel
            </motion.button>

            <motion.button
              className="dashboard-btn secondary"
              onClick={handleUpdateHostel}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ✏️ Update Hostel
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
