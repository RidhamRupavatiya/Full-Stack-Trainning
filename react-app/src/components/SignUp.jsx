// Signup.jsx
import React, { useState } from 'react';
import './LoginSignup.css';  // Import the shared CSS
import { useNavigate } from 'react-router-dom';

const SignUp = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const {name, value} = e.target
    setFormData((prevData) => ({
     ...prevData, 
     [name]:value
    }));
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8001/api/signup/",{
        method:'POST',
        headers:{
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      console.log("Success:", data);

      if (response.ok) {
        setFormData({ username: "", email: "", password: "" });
        navigate('/login')
        alert("Sign Up Successful..!");
      } else {
        alert(`Error: ${data.message}`);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong..!");
    }
  }
  
  return (
    <div className="wrapper">
      <div className="title-text">
        {/* <div className="title login">Login Form</div> */}
        <div className="title signup">Signup Form</div>
      </div>
      <div className="form-container">
        <div className="form-inner">
          <form className="signup" onSubmit={handleSubmit}>
            <div className="field">
              <input 
                name="username"
                value={formData.username}
                onChange={handleChange}
                type="text" placeholder="User Name" required />
            </div>
            <div className="field">
              <input 
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email" placeholder="Email Address" required />
            </div>
            <div className="field">
              <input type="password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password" required />
            </div>
            <div className="field btn">
              <div className="btn-layer"></div>
              <input type="submit" value="Signup" />
            </div>
            <div className="signup-link">
              Already a member? <a href="/login">Login now</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;