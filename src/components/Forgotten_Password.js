import React, { useState } from "react";
import "../styles/Forgotten_Password.css";

function ForgotPassword({ onBackToLogin }) {
  const [step, setStep] = useState(1); // step 1 = enter email, step 2 = enter OTP
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(new Array(6).fill(""));

  // Handle OTP input
  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return;
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Move focus to next input automatically
    if (element.nextSibling && element.value !== "") {
      element.nextSibling.focus();
    }
  };

  return (
    <div className="forgot-container">
      <h2>Forgot Password</h2>

      {step === 1 && (
        <>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            className="next-btn"
            onClick={() => {
              if (email.trim() !== "") setStep(2);
            }}
          >
            Next
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <p>Enter the 6-digit OTP sent to your email</p>
          <div className="otp-boxes">
            {otp.map((data, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={data}
                onChange={(e) => handleOtpChange(e.target, index)}
                onFocus={(e) => e.target.select()}
              />
            ))}
          </div>
          <button className="verify-btn">Verify</button>
        </>
      )}

      <p className="back-login" onClick={onBackToLogin}>
        Back to Login
      </p>
    </div>
  );
}

export default ForgotPassword;
