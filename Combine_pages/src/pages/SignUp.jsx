import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import "./SignUp.css";
import logo from "../assets/signup-logo.png";

function SignUp() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/verify");
  };

  return (
    <div className="container">
      <img src={logo} alt="Ask a Mechanic" className="logo" />
      <h1 className="font-bold text-nowrap text-[14px] mt-5 py-5">
        Sign Up
      </h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>First Name</label>
          <input type="text" placeholder="First Name" />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="Email" />
        </div>
        <div className="form-group">
          <label>Enter Mobile Number</label>
          <PhoneInput
            placeholder="Enter Mobile Number"
            value={phone}
            onChange={setPhone}
            defaultCountry="US" // Defaults to USA with US flag
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="Password" />
        </div>
        <div className="checkbox">
          <input type="checkbox" defaultChecked /> I have read and agree to
          Terms of Service
        </div>
        <button type="submit">Next</button>
      </form>
    </div>
  );
}

export default SignUp;
