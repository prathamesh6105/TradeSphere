import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Login() {
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const { email, password } = inputValue;

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setInputValue({
      ...inputValue,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      const { data } = await axios.post(
        "http://localhost:3002/login",
        {
          ...inputValue,
        },
        { withCredentials: true }
      );

      const { success, message } = data;
      if (success) {
        window.location.href = "http://localhost:3000";
      } else {
        setErrorMsg(message);
      }
    } catch (error) {
      console.log(error);
      setErrorMsg("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="container p-5">
      <div className="row justify-content-center mt-5 mb-5">
        <div className="col-md-5 p-4 border rounded shadow-sm bg-white">
          <h2 className="mb-3 text-center">Login to TradeSphere</h2>
          <p className="text-muted text-center mb-4">
            Welcome back! Enter your credentials
          </p>

          {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={email}
                placeholder="Enter your email"
                className="form-control"
                onChange={handleOnChange}
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="password" className="form-label">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={password}
                placeholder="Enter your password"
                className="form-control"
                onChange={handleOnChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 py-2">
              Login
            </button>
          </form>

          <div className="text-center mt-3">
            <span className="text-muted">
              Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;