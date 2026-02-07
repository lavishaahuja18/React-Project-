// // import React, { useState } from "react";
// // import API from "../services/api";
// // import { useNavigate } from "react-router-dom";
 
// // const Register = () => {
// //   const [name, setName] = useState("");
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const navigate = useNavigate();
 
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     try {
// //       await API.post("/auth/register", { name, email, password });
// //       alert("Registration successful");
// //       navigate("/");
// //     } catch (err) {
// //       alert("Registration failed");
// //     }
// //   };
 
// //   return (
// //     <div>
// //       <h2>Register</h2>
// //       <form onSubmit={handleSubmit}>
// //         <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
// //         <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
// //         <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
// //         <button type="submit">Register</button>
// //       </form>
// //     </div>
// //   );
// // };
 
// // export default Register;
 
// import { useState } from "react";
// import API from "../api/api";
// import "../styles/login.css";
 
// export default function Register() {
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
 
//   const register = async () => {
//     await API.post("/auth/register", form);
//     alert("Registered Successfully");
//   };
 
//   return (
//     <div className="login-container">
//       <div className="login-box">
//         <h2>Register</h2>
//         <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
//         <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
//         <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
//         <button onClick={register}>Register</button>
//       </div>
//     </div>
//   );
// }
 

import { useEffect, useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import API from "../api/api";
import "../styles/login.css"; // Reuse the same CSS for register

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [role, setRole] = useState(""); // defaults to "user" if not chosen
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const location = useLocation();

  // If already logged in, skip register
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedRole = (localStorage.getItem("role") || "user").toLowerCase();
    if (token) {
      navigate(savedRole === "admin" ? "/admin" : "/dashboard", { replace: true });
    }
  }, [navigate]);

  const validate = () => {
    const e = {};

    if (!fullName.trim()) e.fullName = "Full name is required";

    if (!email.trim()) {
      e.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      e.email = "Enter a valid email address";
    }

    if (!password) {
      e.password = "Password is required";
    } else if (password.length < 6) {
      e.password = "Password must be at least 6 characters";
    }

    if (confirm !== password) e.confirm = "Passwords do not match";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const registerUser = async () => {
    if (!validate()) return;

    const selectedRole = (role || "user").toLowerCase();

    try {
      await API.post("/auth/register", {
        name: fullName.trim(),
        email: email.trim(),
        password,
        role: selectedRole,
      });

      // ✅ After successful register → go to Login and prefill email
      navigate("/login", { replace: true, state: { registeredEmail: email } });

      // If your backend returns a token and you want auto-login, you can do:
      // const token = res?.data?.token;
      // if (token) {
      //   localStorage.setItem("token", token);
      //   localStorage.setItem("role", selectedRole);
      //   navigate(selectedRole === "admin" ? "/admin" : "/dashboard", { replace: true });
      // }
    } catch (err) {
      console.error("Register error:", err?.response?.status, err?.response?.data || err?.message);
      alert(err?.response?.data?.message || "Registration failed. Try again.");
    }
  };

  const onRoleKeyDown = (e) => {
    const key = e.key.toLowerCase();
    if (key === "arrowright" || key === "d") setRole("admin");
    if (key === "arrowleft" || key === "a") setRole("user");
    if (key === "enter") registerUser();
  };

  return (
    <div className="magic-bg">
      <div className="glass-card register-card" role="form" aria-label="Register form">
        {/* Title row (same style family as Login) */}
        <div className="title-row">
          <span className="brand-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" className="brand-svg">
              <defs>
                <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3fa9f5" />
                  <stop offset="100%" stopColor="#7e57c2" />
                </linearGradient>
              </defs>
              <rect x="3.5" y="6" width="12.5" height="9.5" rx="2.4" fill="url(#brandGrad)" />
              <rect x="5.3" y="8.1" width="8.8" height="1.1" rx="0.5" fill="#fff" opacity="0.9" />
              <circle cx="18.5" cy="10" r="3.2" className="brand-coin" fill="#43a047" />
              <path
                d="M17.2 9.2h2.6M17.2 10.2h2.6M17.2 10.2c0 1.2.9 2 2.6 2"
                stroke="#fff"
                strokeWidth="0.8"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </span>

          <h1 className="title-text">
            <span className="title-primary">Create your</span>{" "}
            <span className="title-secondary">Account</span>
          </h1>
        </div>

        <p className="subtitle">Get started with Expense Tracker System</p>

        {/* Segmented role toggle */}
        <div
          className={`role-toggle ${role || "user"}`}
          role="radiogroup"
          aria-label="Select role"
          tabIndex={0}
          onKeyDown={onRoleKeyDown}
        >
          <button
            type="button"
            className={`role-chip ${role !== "admin" ? "active" : ""}`}
            role="radio"
            aria-checked={role !== "admin"}
            onClick={() => setRole("user")}
          >
            <span className="chip-icon">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <circle cx="12" cy="8" r="3.4" fill="#fff" />
                <path d="M5 19c0-3.3 3.6-5 7-5s7 1.7 7 5" fill="#fff" opacity="0.4" />
              </svg>
            </span>
            User
          </button>

          <button
            type="button"
            className={`role-chip ${role === "admin" ? "active" : ""}`}
            role="radio"
            aria-checked={role === "admin"}
            onClick={() => setRole("admin")}
          >
            <span className="chip-icon">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path d="M12 2l7 4v6c0 4.4-3.2 7-7 7s-7-2.6-7-7V6l7-4z" fill="#fff" />
                <circle cx="12" cy="12" r="2.3" fill="#7e57c2" opacity="0.9" />
              </svg>
            </span>
            Admin
          </button>

          <span className="chip-separator" />
          <span className={`chip-indicator ${role === "admin" ? "right" : "left"}`} />
        </div>

        <div className="role-status">
          You are registering as <strong>{(role || "user").toUpperCase()}</strong>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            registerUser();
          }}
        >
          <label htmlFor="fullName" className="sr-only">Full Name</label>
          <input
            id="fullName"
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={`glass-input ${errors.fullName ? "input-error" : ""}`}
            required
          />
          {errors.fullName && <div className="error-text">{errors.fullName}</div>}

          <label htmlFor="email" className="sr-only">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className={`glass-input ${errors.email ? "input-error" : ""}`}
            required
          />
          {errors.email && <div className="error-text">{errors.email}</div>}

          <label htmlFor="password" className="sr-only">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            className={`glass-input ${errors.password ? "input-error" : ""}`}
            required
          />
          {errors.password && <div className="error-text">{errors.password}</div>}

          <label htmlFor="confirm" className="sr-only">Confirm Password</label>
          <input
            id="confirm"
            type="password"
            placeholder="Confirm Password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            autoComplete="new-password"
            className={`glass-input ${errors.confirm ? "input-error" : ""}`}
            required
          />
          {errors.confirm && <div className="error-text">{errors.confirm}</div>}

          <button type="submit" className="primary-btn">Register</button>
        </form>

        <div className="signup-row">
          <span>Already have an account?</span>
          <Link to="/login" className="secondary-btn">Login</Link>
        </div>
      </div>
    </div>
  );
}
