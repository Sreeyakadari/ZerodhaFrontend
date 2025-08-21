import React from "react";
import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-5">
              {/* Zerodha style heading */}
              <div className="text-center mb-4">
                <img
                  src="https://zerodha.com/static/images/logo.svg"
                  alt="Zerodha Logo"
                  style={{ width: "120px" }}
                />
                <h4 className="mt-3 fw-semibold text-primary">
                  Sign up to Zerodha
                </h4>
                <p className="text-muted">Start investing in minutes</p>
              </div>

              {/* Form */}
              <form>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Full Name"
                    required
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Email Address"
                    required
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    placeholder="Password"
                    required
                  />
                </div>
                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg rounded-3"
                    style={{ backgroundColor: "#387ed1", border: "none" }}
                  >
                    Sign Up
                  </button>
                </div>
              </form>

              {/* Footer */}
              <p className="text-center mt-4 mb-0 text-muted">
                Already have an account?{" "}
                <Link to="/login" className="text-primary text-decoration-none">
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
