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
      const response = await fetch("http://127.0.0.1:8000/auth/signup/",{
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
    <form>
      <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">username</label>
    <input type="text" name="username"
    onChange={handleChange}
     class="form-control" aria-describedby="emailHelp"/>
  </div>
  <div class="mb-3">
    <label for="exampleInputEmail1" class="form-label">Email address</label>
    <input type="email" name='email' onChange={handleChange} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
  </div>
  <div class="mb-3">
    <label for="exampleInputPassword1" class="form-label">Password</label>
    <input type="password" name='password' onChange={handleChange} class="form-control" id="exampleInputPassword1"/>
  </div>
  <button type="submit" onClick={handleSubmit} class="btn btn-primary">Submit</button>
</form>
  );
};

export default SignUp;