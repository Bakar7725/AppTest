import React, { useState } from "react";
import leftloginpic from "../assets/left_login_pic.png";
import Login from "../components/Login";
import Signup from "../components/Signup";
import ForgotPassword from "../components/Forgotten_Password"; // ✅ Use separate component
import Footer from "../components/Footer";

function MainLayout() {
  const [activeScreen, setActiveScreen] = useState("login"); 
  // can be: 'login', 'signup', or 'forgot'

  return (
    <>
      <div className="login-page-container">
        {/* Left side image */}
        <div className="image-collage-area">
          <img
            src={leftloginpic}
            alt="App Showcase"
            className="collage-image"
          />
        </div>

        {/* Right side content */}
        <div className="login-form-area">
          {activeScreen === "login" && (
            <Login
              onSignupClick={() => setActiveScreen("signup")}
              onForgotPasswordClick={() => setActiveScreen("forgot")}
            />
          )}

          {activeScreen === "signup" && (
            <Signup onLoginClick={() => setActiveScreen("login")} />
          )}

          {activeScreen === "forgot" && (
            <ForgotPassword onBackToLogin={() => setActiveScreen("login")} />
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}

export default MainLayout;
