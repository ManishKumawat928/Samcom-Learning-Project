import React from "react";
import { Link } from "react-router-dom";
import "./Signup_in.css"; 
const Login = () => {
  return (
    <>
      <div className="container">
        <h1>Sign in</h1>
        <form>
          <input type="email" placeholder="Enter email" required />
          <input type="password" placeholder="Enter password" required />
          <button>Sign in</button>
          <p>
            Create a new account
            <Link to="/"> Register</Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;
