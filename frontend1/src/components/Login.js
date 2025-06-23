import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Login1.css";

const Login = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>LOGIN</h2>
        <p>Access your account</p>
        <div className="input-group">
          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />
        </div>
        <div className="input-group">
          <label>Password</label>
          <div className="password-wrapper">
            <input 
              type={passwordVisible ? "text" : "password"} 
              placeholder="Enter your password" 
              required 
            />
            <button 
              type="button" 
              className="toggle-password" 
              onClick={() => setPasswordVisible(!passwordVisible)}
            >
              {passwordVisible ? "👁️" : "🔒"}
            </button>
          </div>
        </div>
        <button className="login-btn">Login</button>
        <p>
          Don't have an account? <Link to="/signup" className="signup-link">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
