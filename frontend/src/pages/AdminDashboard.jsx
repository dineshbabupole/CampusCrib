import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";
export default function AdminDashboard() {
  const [hostels, setHostels] = useState([]);
  const [status, setStatus] = useState("PENDING");

  useEffect(() => {
    fetchHostels();
  }, [status]);

  const fetchHostels = async () => {
    const res = await axios.get(`/api/admin/hostels/status/${status}`);
    setHostels(res.data);
  };

  const approveHostel = async (id) => {
    await axios.put(`/api/admin/hostels/${id}/approve`);
    fetchHostels();
  };

  const rejectHostel = async (id) => {
    await axios.put(`/api/admin/hostels/${id}/reject`);
    fetchHostels();
  };

  return (
    <div className="admin-dashboard">
  <h1 className="admin-title">Admin Dashboard</h1>

  <div className="status-tabs">
    {["PENDING", "APPROVED", "REJECTED"].map((s) => (
      <button
        key={s}
        className={status === s ? "active" : ""}
        onClick={() => setStatus(s)}
      >
        {s}
      </button>
    ))}
  </div>

  <table className="hostel-table">
    <thead>
      <tr>
        <th>Name</th>
        <th>Location</th>
        <th>Status</th>
        {status === "PENDING" && <th>Actions</th>}
      </tr>
    </thead>
    <tbody>
      {hostels.map((hostel) => (
        <tr key={hostel.id}>
          <td>{hostel.name}</td>
          <td>{hostel.location}</td>
          <td>{hostel.status}</td>
          {status === "PENDING" && (
            <td>
              <button
                onClick={() => approveHostel(hostel.id)}
                className="action-btn approve-btn"
              >
                Approve
              </button>
              <button
                onClick={() => rejectHostel(hostel.id)}
                className="action-btn reject-btn"
              >
                Reject
              </button>
            </td>
          )}
        </tr>
      ))}
    </tbody>
  </table>
</div>
  );
}
