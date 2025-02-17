// Login.jsx
import React, { useState } from 'react';
// import './LoginSignup.css';  // Import the shared CSS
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
      const response = await fetch("http://127.0.0.1:8000/auth/login/",{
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
  <form>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">username</label>
    <input type="username" name="username"
    onChange={handleChange}
     class="form-control" aria-describedby="emailHelp"/>
  </div>
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Password</label>
    <input type="password"
    onChange={handleChange} name="password" class="form-control" id="exampleInputPassword1"/>
  </div>
  <button type="submit" onClick={handleSubmit} class="btn btn-primary">Submit</button>
</form>
  );
};

export default LogIn;