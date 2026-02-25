import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignIn.css";
import logo from "../assets/signin-logo.png";

function SignIn() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">
          <img src={logo} alt="Logo" className="logo" />
          <span className="title-text">Sign in</span>
        </h1>
        <p className="text-center text-[14px] h-10 flex items-center justify-center text-gray-600">
          Enter your account details
        </p>

        <form onSubmit={handleSubmit} className="form w-full">
          <div className="field">
            <label className="field-label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Chuksjohn@gmail.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label className="field-label">Password</label>
            <input
              type="password"
              name="password"
              className="input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="row">
            <label className="remember">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
              />
              <span className="text-nowrap">Remember me</span>
            </label>
            <button type="button" className="link-btn font-bold">
              Recover password
            </button>
          </div>

          <button type="submit" className="primary-btn">
            Sign in
          </button>
        </form>

        <div className="divider">
          <span>or</span>
        </div>

        <button className="secondary-btn">Log in</button>

        <p className="signup-text flex justify-between items-center">
          <span className="text-nowrap">You don&apos;t have an account? </span>
          <button
            className="link-btn inline createSpecial"
            onClick={() => navigate("/signup")}
          >
            Create an account
          </button>
        </p>
      </div>
    </div>
  );
}

export default SignIn;
