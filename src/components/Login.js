import React from "react";
import appLogo from "../assets/white_logo.png";
import "../styles/Login.css";


function Login({ onSignupClick, onForgotPasswordClick }) {

  return (
    <>
      <div className="login-card">
        <div className="app-logo-placeholder">
          <img src={appLogo} alt="Your App Logo" className="app-logo" />
        </div>

        <form className="login-form">
          <input
            type="text"
            placeholder="Phone number, username, or email address"
            required
          />
          <div className="password-input-group">
            <input type="password" placeholder="Password" required />
            <button type="button" className="show-hide-password">
              Show
            </button>
          </div>
          <button type="submit" className="login-button">
            Log in
          </button>
        </form>

        <div className="or-separator">
          <div className="line"></div>
          <span>OR</span>
          <div className="line"></div>
        </div>

        <a href="#" className="forgot-password" onClick={onForgotPasswordClick}>
        Forgotten your password?
      </a>

      </div>

      <div className="signup-card">
        <p>
          Don't have an account?{" "}
          <a href="#" className="signup-link" onClick={onSignupClick}>
            Sign up
          </a>
        </p>
      </div>
    </>
  );
}

export default Login;
