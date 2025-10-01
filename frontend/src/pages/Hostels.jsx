import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Hostels.css";

export default function Hostels() {
  const [hostels, setHostels] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token"); // get token from storage

  useEffect(() => {
    axios
      .get("/hostel/getAll", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) =>
        setHostels(
          res.data.sort((a, b) => a.college.localeCompare(b.college)) // Sort by college
        )
      )
      .catch((err) => console.error("Error fetching hostels:", err));
  }, []);

  const filteredHostels = hostels.filter((h) =>
    h.college?.toLowerCase().includes(search.toLowerCase())
  );

  const handleViewDetails = (id) => {
    navigate(`/hostel/${id}`); // go to HostelDetails page
  };

  return (
    <div className="hostels-page">
      <h1 className="page-title">🏨 Available Hostels</h1>

      {/* Search */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Search by College Name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Cards */}
      <div className="hostels-grid">
        {filteredHostels.length > 0 ? (
          filteredHostels.map((hostel) => (
            <div className="hostel-card" key={hostel.id}>
              <div className="img-wrapper">
                {hostel.images && hostel.images.length > 0 ? (
                  <img
                    src={hostel.images[0].imageUrl}
                    alt={hostel.name}
                    onError={(e) => (e.target.style.display = "none")}
                  />
                ) : (
                  <p className="no-img">No image</p>
                )}
              </div>
              <div className="hostel-info">
                <h3>{hostel.name}</h3>
                <p className="desc">{hostel.description}</p>
                <p className="college">🏫 {hostel.college}</p>
                {/* View Details button */}
                <button
                  className="view-btn"
                  onClick={() => handleViewDetails(hostel.id)}
                >
                  View Details →
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="no-results">No hostels found</p>
        )}
      </div>
    </div>
  );
}
