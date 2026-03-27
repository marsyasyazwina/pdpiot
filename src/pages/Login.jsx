import React from 'react';
import { FaUser, FaLock } from "react-icons/fa";
import "./Login.css";
import logo from "../assets/logopdp.png";

function Login() {
  return (
    <div className="login-container">
      <div className="login-content">
        
        <header className="top-header">
         <div className="logo-wrapper">
    <img src={logo} alt="Logo" className="logo-image" />
  </div>
          <p className="brand-text">Smart classroom energy</p>
        </header>

        <div className="middle-section">
          <div className="login-text">
            <p>Please insert your</p>
            <p>username and password</p>
          </div>

          <form className="form-section" onSubmit={(e) => e.preventDefault()}>
            <div className="input-wrapper">
              <FaUser className="input-icon" />
              <input type="text" placeholder="Username" className="input-field" />
            </div>

            <div className="input-wrapper">
              <FaLock className="input-icon" />
              <input type="password" placeholder="Password" className="input-field" />
            </div>

            <button type="submit" className="login-button">Login</button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Login;