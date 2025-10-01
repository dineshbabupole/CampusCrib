import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigation
import axios from "axios";
import "./HostelForm.css";

export default function HostelForm({ ownerId }) {
  const navigate = useNavigate(); // ✅ initialize navigation
  const userdata = JSON.parse(localStorage.getItem("studentdata"));
  const token = localStorage.getItem("token");
  const onSuccess = userdata?.success;
    console.log("Owner ID:", token);
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    college: "",
    latitude: "",
    longitude: "",
    description: "",
  });

  const [images, setImages] = useState([]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setFormData((prev) => ({
            ...prev,
            latitude: latitude.toFixed(6),
            longitude: longitude.toFixed(6),
          }));
        },
        (err) => {
          console.warn("Geolocation error:", err);
        }
      );
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImages([...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    const hostelData = { ...formData, owner: { id: ownerId } };

    data.append(
      "hostel",
      new Blob([JSON.stringify(hostelData)], { type: "application/json" })
    );

    images.forEach((img) => data.append("images", img));

    try {
      const res = await axios.post(
        "/hostel/addHostel",
        data,
        {
          headers: {
             Authorization: `Bearer ${token}` 
            },
        }
      );
      alert("Hostel saved successfully!");
      if (onSuccess) onSuccess(res.data);
    } catch (err) {
      console.error("Error saving hostel:", err);
      alert("Failed to save hostel");
    }
  };

  return (
    <div className="hostel-form-wrapper">
      <div className="hostel-form-card">
      
        <button
          className="home-button"
          onClick={() => navigate("/OwnerDashboard")}
        >
          🏠 Home
        </button>

        <h2 className="hostel-form-title">🏨 Add / Update Hostel</h2>

        <form onSubmit={handleSubmit} className="hostel-form">
          <input
            type="text"
            name="name"
            placeholder="Hostel Name"
            value={formData.name}
            onChange={handleChange}
            className="hostel-input"
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="hostel-input"
            required
          />

          <input
            type="text"
            name="college"
            placeholder="College"
            value={formData.college}
            onChange={handleChange}
            className="hostel-input"
          />

          <div className="hostel-coords">
            <input
              type="text"
              name="latitude"
              placeholder="Latitude"
              value={formData.latitude}
              readOnly
              className="hostel-input readonly"
            />
            <input
              type="text"
              name="longitude"
              placeholder="Longitude"
              value={formData.longitude}
              readOnly
              className="hostel-input readonly"
            />
          </div>

          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            className="hostel-textarea"
          />

          <div className="hostel-file">
            <label className="file-label">📂 Upload Images</label>
            <input type="file" multiple onChange={handleFileChange} />
          </div>

          {images.length > 0 && (
            <div className="uploaded-files">
              <h4>Selected Files:</h4>
              <ul>
                {images.map((file, index) => (
                  <li key={index}>{file.name}</li>
                ))}
              </ul>
            </div>
          )}

          <button type="submit" className="hostel-submit">
            💾 Save Hostel
          </button>
        </form>
      </div>
    </div>
  );
}
