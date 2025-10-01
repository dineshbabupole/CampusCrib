import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Authpage.css";

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [role, setRole] = useState("student"); 
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isRegister) {
        const signUpData = {
          email: formData.email,
          userName: formData.username,
          password: formData.password,
          role: role === "owner" ? "OWNER" : "STUDENT",
        };
        await axios.post("/auth/register", signUpData);
        const data={
             fullName: formData.username,
             mail: formData.email,
             hostel:null
        }
        const response1=await axios.post("/owner/add", data);
        console.log(response1);
        localStorage.setItem("ownerdata", JSON.stringify(response1.data));
        alert("Registration successful! Please log in.");
        setIsRegister(false); 
      } else {
        const loginData = {
          userName: formData.username,
          password: formData.password,
          role: role === "owner" ? "OWNER" : "STUDENT",
        };
        const response = await axios.post(
          "/auth/login",
          loginData
        );
        const { token, user } = response.data;

        
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        setIsRegister(false);

        
        if (user.role === "OWNER") {
          navigate(`/OwnerDashboard`);
        } else {
          navigate(`/hostels`);
        }
      }
    } catch (err) {
      console.error(err);
      alert("Invalid credentials or server error");
      setIsRegister(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?fit=crop&w=800&q=80"
          alt="Welcome"
        />
        <div className="auth-welcome-text">
          <h1>Welcome to CampusCrib</h1>
          <p>Find the best hostels around your campus in a few clicks!</p>
        </div>
      </div>

      <div className="auth-right">
        <div className={`flip-card ${isRegister ? "flipped" : ""}`}>

          <div className="flip-card-front">
            <h2>Sign In</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
  
              <div className="role-selector">
                <label>
                  <input
                    type="radio"
                    value="student"
                    checked={role === "student"}
                    onChange={() => setRole("student")}
                  />
                  Student
                </label>
                <label>
                  <input
                    type="radio"
                    value="owner"
                    checked={role === "owner"}
                    onChange={() => setRole("owner")}
                  />
                  Owner
                </label>
              </div>
              <motion.button
                type="submit"
                className="auth-btn"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Sign In
              </motion.button>
            </form>
            <p className="toggle-text" onClick={() => setIsRegister(true)}>
              New to CampusCrib? <span>Create account</span>
            </p>
          </div>

          
          <div className="flip-card-back">
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              
              <div className="role-selector">
                <label>
                  <input
                    type="radio"
                    value="student"
                    checked={role === "student"}
                    onChange={() => setRole("student")}
                  />
                  Student
                </label>
                <label>
                  <input
                    type="radio"
                    value="owner"
                    checked={role === "owner"}
                    onChange={() => setRole("owner")}
                  />
                  Owner
                </label>
              </div>
              <motion.button
                type="submit"
                className="auth-btn"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Register
              </motion.button>
            </form>
            <p className="toggle-text" onClick={() => setIsRegister(false)}>
              Already have an account? <span>Sign In</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

