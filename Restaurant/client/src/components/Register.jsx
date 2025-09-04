import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Signup_in.css";
import axios from "axios";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3001/auth/user/register",
        formData
      );
      if (response.data.success) {
        alert(response.data.message);
        navigate("/login");
      }
      alert(response.data.message);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>Sign Up</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={formData.name}
          onChange={handleChange}
          type="text"
          name="name"
          placeholder="Enter name"
          required
        />
        <input
          value={formData.email}
          name="email"
          onChange={handleChange}
          type="email"
          placeholder="Enter email"
          required
        />
        <input
          name="password"
          value={formData.password}
          onChange={handleChange}
          type="password"
          placeholder="Enter password"
          required
        />
        <button type="submit">Signup</button>
        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
