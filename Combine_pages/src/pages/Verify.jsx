import { useState, useEffect, useRef } from "react";
import "./Verify.css";
import logo from "../assets/verify-logo.png";

function Verify() {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(120); // 2:00 in seconds
  const [canResend, setCanResend] = useState(false);

  const inputRef = useRef(null);

  // Timer countdown
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  // Auto-focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (value) => {
    const sanitized = value.replace(/[^a-zA-Z0-9]/g, "").slice(0, 6);
    setOtp(sanitized);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const code = otp;
    if (code.length !== 6) {
      alert("Please enter all 6 digits");
      return;
    }

    console.log("Verifying code:", code);

    // For demo: pretend success after 1.5s
    setTimeout(() => {
      alert("Verification successful! (demo)");
    }, 1500);
  };

  const handleResend = () => {
    if (!canResend) return;

    console.log("Resend code requested");
    setTimer(120);
    setCanResend(false);
    setOtp("");
    inputRef.current?.focus();
  };

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  return (
    <div className="container">
      <img src={logo} alt="ASOR Automotive" className="logo" />

      <h1 className="text-nowrap text-[14px]">Verify your number</h1>

      <p className="subtitle">
        Kindly check your spam box for your verification code
      </p>

      <form onSubmit={handleSubmit} className="form">
        <label className="input-label">Enter code</label>

        <div className="otp-container">
          <input
            ref={inputRef}
            type="text"
            value={otp}
            onChange={(e) => handleChange(e.target.value)}
            className="otp-box"
            maxLength={6}
            autoComplete="off"
          />
        </div>

        <p className="timer">
          The code will expire in {minutes}:
          {seconds.toString().padStart(2, "0")}
        </p>

        <p className="resend">
          <span className="text-nowrap">Didn't get a code? </span>
          <button
            type="button"
            onClick={handleResend}
            disabled={!canResend}
            className={`resend-btn ${canResend ? "active" : ""}`}
          >
            Resend
          </button>
        </p>

        <button type="submit" className="submit-btn">
          Next
        </button>
      </form>
    </div>
  );
}

export default Verify;
