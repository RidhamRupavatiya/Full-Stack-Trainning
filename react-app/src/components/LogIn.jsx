// Login.jsx
import React, { useState } from 'react';
import './LoginSignup.css';  // Import the shared CSS
import { useNavigate } from "react-router-dom";

import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

const LogIn = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8001/api/login/",{
        method:'POST',
        headers:{
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      console.log("Success:", data);

      if (response.ok) {
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);
        setFormData({username:"", password:""});
        setIsLoggedIn(true)
        navigate("/");
        toast.success("Login successful!");
      } else {
        toast.error(`Error: ${data.message}`);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Invalid username or password.");
    }
  }

  return (
    <div className="wrapper">
      <div className="title-text">
        <div className="title login">Login Form</div>
        {/* <div className="title signup">Signup Form</div> */}
      </div>
      <div className="form-container">
        <div className="form-inner">
          <form className="login" onSubmit={handleSubmit}>
            <div className="field">
              <input 
              name="username"
              value={formData.username}
              onChange={handleChange}
              type="text" placeholder="User Nane" required />
            </div>
            <div className="field">
              <input 
              name="password"
              value={formData.password}
              onChange={handleChange}
              type="password" placeholder="Password" required />
            </div>
            <div className="pass-link">
              <a href="#">Forgot password?</a>
            </div>
            <div className="field btn">
              <div className="btn-layer"></div>
              <input type="submit" value="Login" />
            </div>
            <div className="signup-link">
              Not a member? <a href="/signup">Signup now</a>
            </div>
          </form>
          {/* Toast Container for displaying notifications */}

        </div>
      </div>
    <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default LogIn;