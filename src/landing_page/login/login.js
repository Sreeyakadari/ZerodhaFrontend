import React from "react";
import { Link } from "react-router-dom";

function Login() {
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
                <h4 className="mt-3 fw-semibold text-primary">Welcome back</h4>
                <p className="text-muted">Login to continue</p>
              </div>

              {/* Form */}
              <form>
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
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <input type="checkbox" id="rememberMe" />{" "}
                    <label htmlFor="rememberMe" className="text-muted">
                      Remember me
                    </label>
                  </div>
                  <a
                    href="/forgot-password"
                    className="text-primary text-decoration-none"
                  >
                    Forgot Password?
                  </a>
                </div>
                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg rounded-3"
                    style={{ backgroundColor: "#387ed1", border: "none" }}
                  >
                    Log In
                  </button>
                </div>
              </form>

              {/* Footer */}
              <p className="text-center mt-4 mb-0 text-muted">
                Don’t have an account?{" "}
                <Link
                  to="/signup"
                  className="text-primary text-decoration-none"
                >
                  Sign Up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
