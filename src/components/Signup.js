import React from "react";
import appLogo from "../assets/white_logo.png";
import "../styles/Signup.css";


function Signup({ onLoginClick }) {
  return (
    <>
      <div className="login-card signup-content">
        <div className="app-logo-placeholder">
          <img src={appLogo} alt="Your App Logo" className="app-logo" />
        </div>

        <form className="login-form signup-form">
          <input type="text" placeholder="Mobile Number or Email" required />
          <input type="text" placeholder="Full Name" required />
          <input type="text" placeholder="Username" required />
          <input type="password" placeholder="Password" required />

          <p className="signup-info-text">
            People who use our service may have uploaded your contact information to SocialLink.{" "}
            <a href="#">Learn More</a>
          </p>

          <p className="signup-terms-text">
            By signing up, you agree to our <a href="#">Terms</a>,{" "}
            <a href="#">Privacy Policy</a> and <a href="#">Cookies Policy</a>.
          </p>

          <button type="submit" className="login-button">
            Sign up
          </button>
        </form>
      </div>

      <div className="signup-card">
        <p>
          Have an account?{" "}
          <a href="#" className="signup-link" onClick={onLoginClick}>
            Log in
          </a>
        </p>
      </div>
    </>
  );
}

export default Signup;
