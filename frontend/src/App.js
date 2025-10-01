import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Hostels from "./pages/Hostels";
import AuthPage from "./pages/Authpage";
import OwnerDashboard from "./pages/OwnerDashboard";
import HostelForm from "./pages/HostelForm";
import HostelDetails from "./pages/HostelDetails";
import ReviewForm from "./pages/ReviewForm";   // ✅ import new review form
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  const owner = localStorage.getItem("ownerdata");
  console.log("Owner from localStorage:", owner);
  const parsedOwner = owner ? JSON.parse(owner) : null;
  const id = parsedOwner ? parsedOwner.id : null;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<AuthPage />} />

        <Route
          path="/hostels"
          element={
            <ProtectedRoute>
              <Hostels />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hostel/:id"
          element={
            <ProtectedRoute>
              <HostelDetails />
            </ProtectedRoute>
          }
        />

        {/* ✅ Review Form Route for Students */}
        <Route
          path="/hostel/:id/review"
          element={
            <ProtectedRoute>
              <ReviewForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/OwnerDashboard"
          element={
            <ProtectedRoute role="OWNER">
              <OwnerDashboard ownerId={id} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hostelForm"
          element={
            <ProtectedRoute role="OWNER">
              <HostelForm ownerId={id} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
