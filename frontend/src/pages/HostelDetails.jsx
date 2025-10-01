import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./HostelDetails.css";

export default function HostelDetails() {
  const { id } = useParams();
  const [hostel, setHostel] = useState(null);
  const [selectedImg, setSelectedImg] = useState(null);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`/hostel/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setHostel(res.data);
        if (res.data.images && res.data.images.length > 0) {
          setSelectedImg(res.data.images[0].imageUrl);
        }
      })
      .catch((err) => console.error("Error fetching hostel:", err));
  }, [id, token]);

  if (!hostel) return <p>Loading hostel details...</p>;

  // Google Maps link
  const mapsLink =
    hostel.latitude && hostel.longitude
      ? `https://www.google.com/maps/dir/?api=1&destination=${hostel.latitude},${hostel.longitude}`
      : null;

  const handleGiveReview = () => {
    navigate(`/hostel/${id}/review`);
  };

  return (
    <div className="details-page">
      <div className="details-card">
        {/* Image Section */}
        <div className="details-img">
          <div className="thumbnails">
            {hostel.images &&
              hostel.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img.imageUrl}
                  alt={`thumb-${idx}`}
                  className={selectedImg === img.imageUrl ? "active" : ""}
                  onClick={() => setSelectedImg(img.imageUrl)}
                />
              ))}
          </div>

          <div className="main-img">
            <img src={selectedImg} alt={hostel.name} />
          </div>
        </div>

        {/* Info Section */}
        <div className="details-info">
          <h2>{hostel.name}</h2>
          <p className="college">🏫 {hostel.college}</p>
          <p className="location">📍 {hostel.location}</p>
          <p className="desc">{hostel.description}</p>

          <button className="book-btn">Book Now</button>

          {mapsLink && (
            <a
              href={mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="maps-btn"
            >
              Get Directions 🚗
            </a>
          )}

          <button onClick={handleGiveReview} className="review-btn">
            Give Review ✍️
          </button>
        </div>
      </div>

      {/* ✅ Reviews Section */}
      <div className="reviews-section">
        <h3>Student Reviews</h3>
        {hostel.reviews && hostel.reviews.length > 0 ? (
          hostel.reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <strong>{review.student?.name || "Anonymous"}</strong>
                <span className="stars">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </span>
              </div>
              <p className="review-comment">"{review.comment}"</p>
            </div>
          ))
        ) : (
          <p>No reviews yet. Be the first to write one!</p>
        )}
      </div>
    </div>
  );
}
