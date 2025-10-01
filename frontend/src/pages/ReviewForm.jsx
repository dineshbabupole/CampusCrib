import React, { useState } from "react";
import axios from "axios";
import "./ReviewForm.css";

export default function ReviewForm({ hostelId, studentId, studentName, onReviewAdded }) {
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token"); // get token from localStorage

    if (!token) {
      console.error("No authentication token found!");
      return;
    }

    const reviewData = {
      reviewerName: studentName,
      comment: comment,
      rating: rating,
      hostel: { id: hostelId },
      student: { id: studentId },
    };

    try {
      await axios.post("/reviews/add", reviewData, {
        headers: {
          Authorization: `Bearer ${token}`, // attach token
        },
      });
      setComment("");
      setRating(0);
      if (onReviewAdded) {
        onReviewAdded();
      }
    } catch (err) {
      console.error("Error submitting review:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h2>Write a Review</h2>
      <p>
        Logged in as: <span>{studentName}</span>
      </p>

      <label>Rating (1 - 5)</label>
      <select
        value={rating}
        onChange={(e) => setRating(parseInt(e.target.value))}
      >
        <option value="0">Select Rating</option>
        {[1, 2, 3, 4, 5].map((star) => (
          <option key={star} value={star}>
            {star} Star{star > 1 ? "s" : ""}
          </option>
        ))}
      </select>

      <textarea
        placeholder="Write your review here..."
        rows="4"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button type="submit">Submit Review</button>
    </form>
  );
}
