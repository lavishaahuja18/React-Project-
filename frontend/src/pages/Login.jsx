
// // // // // // // // // import React, { useState } from "react";
// // // // // // // // // import API from "../services/api";
// // // // // // // // // import { useNavigate } from "react-router-dom";
// // // // // // // // // import "../styles/Login.css";
 
 
// // // // // // // // // const Login = () => {
// // // // // // // // //   const [email, setEmail] = useState("");
// // // // // // // // //   const [password, setPassword] = useState("");
// // // // // // // // //   const navigate = useNavigate();
 
// // // // // // // // //   const handleSubmit = async (e) => {
// // // // // // // // //     e.preventDefault();
// // // // // // // // //     try {
// // // // // // // // //       const res = await API.post("/auth/login", { email, password });
// // // // // // // // //       localStorage.setItem("token", res.data.token);
// // // // // // // // //       navigate("/dashboard");
// // // // // // // // //     } catch (err) {
// // // // // // // // //       alert("Login failed!");
// // // // // // // // //     }
// // // // // // // // //   };
 
// // // // // // // // //   return (
// // // // // // // // //     <div>
// // // // // // // // //       <h2>Login</h2>
// // // // // // // // //       <form onSubmit={handleSubmit}>
// // // // // // // // //         <input
// // // // // // // // //           type="email"
// // // // // // // // //           placeholder="Email"
// // // // // // // // //           value={email}
// // // // // // // // //           onChange={(e) => setEmail(e.target.value)}
// // // // // // // // //           required
// // // // // // // // //         />
// // // // // // // // //         <input
// // // // // // // // //           type="password"
// // // // // // // // //           placeholder="Password"
// // // // // // // // //           value={password}
// // // // // // // // //           onChange={(e) => setPassword(e.target.value)}
// // // // // // // // //           required
// // // // // // // // //         />
// // // // // // // // //         <button type="submit">Login</button>
// // // // // // // // //       </form>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // };
 
// // // // // // // // // export default Login;
 
// // // // // // // // // import { useState } from "react";
// // // // // // // // // import API from "../api/api";
// // // // // // // // // import { useNavigate } from "react-router-dom";
// // // // // // // // // import "../styles/login.css";
 
// // // // // // // // // export default function Login() {
// // // // // // // // //   const [email, setEmail] = useState("");
// // // // // // // // //   const [password, setPassword] = useState("");
// // // // // // // // //   const navigate = useNavigate();
 
// // // // // // // // //   const loginUser = async () => {
// // // // // // // // //     try {
// // // // // // // // //       const res = await API.post("/auth/login", { email, password });
// // // // // // // // //       localStorage.setItem("token", res.data.token);
// // // // // // // // //       localStorage.setItem("role", res.data.role);
// // // // // // // // //       navigate(res.data.role === "admin" ? "/admin" : "/dashboard");
// // // // // // // // //     } catch {
// // // // // // // // //       alert("Invalid Credentials");
// // // // // // // // //     }
// // // // // // // // //   };
 
// // // // // // // // //   return (
// // // // // // // // //     <div className="login-container">
// // // // // // // // //       <div className="login-box">
// // // // // // // // //         <h2>Login</h2>
// // // // // // // // //         <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
// // // // // // // // //         <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
// // // // // // // // //         <button onClick={loginUser}>Login</button>
// // // // // // // // //       </div>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }
 
// // // // // // // // // import { useState } from "react";
// // // // // // // // // import API from "../api/api";
// // // // // // // // // import { useNavigate } from "react-router-dom";
// // // // // // // // // import "../styles/login.css";

// // // // // // // // // export default function Login() {
// // // // // // // // //   const [email, setEmail] = useState("");
// // // // // // // // //   const [password, setPassword] = useState("");
// // // // // // // // //   const [role, setRole] = useState(""); // new state to show role
// // // // // // // // //   const navigate = useNavigate();

// // // // // // // // //   const loginUser = async () => {
// // // // // // // // //     try {
// // // // // // // // //       const res = await API.post("/auth/login", { email, password });
// // // // // // // // //       localStorage.setItem("token", res.data.token);
// // // // // // // // //       localStorage.setItem("role", res.data.role);

// // // // // // // // //       // set role in state so we can display it
// // // // // // // // //       setRole(res.data.role);

// // // // // // // // //       // navigate after showing role
// // // // // // // // //       setTimeout(() => {
// // // // // // // // //         navigate(res.data.role === "admin" ? "/admin" : "/dashboard");
// // // // // // // // //       }, 1500); // small delay so user sees the role message
// // // // // // // // //     } catch {
// // // // // // // // //       alert("Invalid Credentials");
// // // // // // // // //     }
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <div className="login-container">
// // // // // // // // //       <div className="login-box">
// // // // // // // // //         <h2>Login</h2>
// // // // // // // // //         <input
// // // // // // // // //           placeholder="Email"
// // // // // // // // //           onChange={(e) => setEmail(e.target.value)}
// // // // // // // // //         />
// // // // // // // // //         <input
// // // // // // // // //           type="password"
// // // // // // // // //           placeholder="Password"
// // // // // // // // //           onChange={(e) => setPassword(e.target.value)}
// // // // // // // // //         />
// // // // // // // // //         <button onClick={loginUser}>Login</button>

// // // // // // // // //         {/* Show role after login */}
// // // // // // // // //         {role && (
// // // // // // // // //           <p className="login-role">
// // // // // // // // //             ✅ You are logged in as <strong>{role.toUpperCase()}</strong>
// // // // // // // // //           </p>
// // // // // // // // //         )}
// // // // // // // // //       </div>
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // import { useState } from "react";
// // // // // // // // import API from "../api/api";
// // // // // // // // import { useNavigate } from "react-router-dom";
// // // // // // // // import "../styles/login.css";

// // // // // // // // export default function Login() {
// // // // // // // //   const [email, setEmail] = useState("");
// // // // // // // //   const [password, setPassword] = useState("");
// // // // // // // //   const [role, setRole] = useState("user"); // default role
// // // // // // // //   const navigate = useNavigate();

// // // // // // // //   const loginUser = async () => {
// // // // // // // //     try {
// // // // // // // //       const res = await API.post("/auth/login", { email, password, role });
// // // // // // // //       localStorage.setItem("token", res.data.token);
// // // // // // // //       localStorage.setItem("role", role);

// // // // // // // //       // Navigate based on selected role
// // // // // // // //       navigate(role === "admin" ? "/admin" : "/dashboard");
// // // // // // // //     } catch {
// // // // // // // //       alert("Invalid Credentials");
// // // // // // // //     }
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <div className="login-container">
// // // // // // // //       <div className="login-box">
// // // // // // // //         <h2>Login</h2>
// // // // // // // //         <input
// // // // // // // //           placeholder="Email"
// // // // // // // //           onChange={(e) => setEmail(e.target.value)}
// // // // // // // //         />
// // // // // // // //         <input
// // // // // // // //           type="password"
// // // // // // // //           placeholder="Password"
// // // // // // // //           onChange={(e) => setPassword(e.target.value)}
// // // // // // // //         />

// // // // // // // //         {/* Role selector */}
// // // // // // // //         <div className="role-select">
// // // // // // // //           <label>
// // // // // // // //             <input
// // // // // // // //               type="radio"
// // // // // // // //               value="user"
// // // // // // // //               checked={role === "user"}
// // // // // // // //               onChange={(e) => setRole(e.target.value)}
// // // // // // // //             />
// // // // // // // //             User
// // // // // // // //           </label>
// // // // // // // //           <label>
// // // // // // // //             <input
// // // // // // // //               type="radio"
// // // // // // // //               value="admin"
// // // // // // // //               checked={role === "admin"}
// // // // // // // //               onChange={(e) => setRole(e.target.value)}
// // // // // // // //             />
// // // // // // // //             Admin
// // // // // // // //           </label>
// // // // // // // //         </div>

// // // // // // // //         <button onClick={loginUser}>Login</button>
// // // // // // // //       </div>
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // import { useState } from "react";
// // // // // // // import { useNavigate } from "react-router-dom";
// // // // // // // import API from "../api/api";
// // // // // // // import "../styles/login.css";

// // // // // // // export default function Login() {
// // // // // // //   const [email, setEmail] = useState("");
// // // // // // //   const [password, setPassword] = useState("");
// // // // // // //   const [role, setRole] = useState("");
// // // // // // //   const navigate = useNavigate();

// // // // // // //   const loginUser = async () => {
// // // // // // //     if (!role) {
// // // // // // //       alert("Please select your role: User or Admin");
// // // // // // //       return;
// // // // // // //     }

// // // // // // //     try {
// // // // // // //       const res = await API.post("/auth/login", { email, password, role });
// // // // // // //       localStorage.setItem("token", res.data.token);
// // // // // // //       localStorage.setItem("role", role);
// // // // // // //       navigate(role === "admin" ? "/admin" : "/dashboard");
// // // // // // //     } catch {
// // // // // // //       alert("Invalid credentials");
// // // // // // //     }
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="login-wrapper">
// // // // // // //       <div className="login-box">
// // // // // // //         <h1>Expense Tracker System</h1>
// // // // // // //         <p className="subtitle">Welcome back! Please log in to continue</p>

// // // // // // //         <input
// // // // // // //           type="email"
// // // // // // //           placeholder="Email Address"
// // // // // // //           value={email}
// // // // // // //           onChange={(e) => setEmail(e.target.value)}
// // // // // // //         />
// // // // // // //         <input
// // // // // // //           type="password"
// // // // // // //           placeholder="Password"
// // // // // // //           value={password}
// // // // // // //           onChange={(e) => setPassword(e.target.value)}
// // // // // // //         />

// // // // // // //         <div className="role-select">
// // // // // // //           <label>
// // // // // // //             <input
// // // // // // //               type="radio"
// // // // // // //               value="user"
// // // // // // //               checked={role === "user"}
// // // // // // //               onChange={(e) => setRole(e.target.value)}
// // // // // // //             />
// // // // // // //             User
// // // // // // //           </label>
// // // // // // //           <label>
// // // // // // //             <input
// // // // // // //               type="radio"
// // // // // // //               value="admin"
// // // // // // //               checked={role === "admin"}
// // // // // // //               onChange={(e) => setRole(e.target.value)}
// // // // // // //             />
// // // // // // //             Admin
// // // // // // //           </label>
// // // // // // //         </div>

// // // // // // //         <button onClick={loginUser}>LOGIN</button>

// // // // // // //         <p className="signup-link">
// // // // // // //           Don’t have an account? <a href="/register">Sign Up</a>
// // // // // // //         </p>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }



// // // // // // import { useEffect, useState } from "react";
// // // // // // import { useNavigate, Link } from "react-router-dom";
// // // // // // import API from "../api/api";
// // // // // // import "../styles/login.css";

// // // // // // export default function Login() {
// // // // // //   const [email, setEmail] = useState("");
// // // // // //   const [password, setPassword] = useState("");
// // // // // //   const [role, setRole] = useState(""); // optional: trust server role instead
// // // // // //   const navigate = useNavigate();

// // // // // //   // If already logged in, redirect immediately
// // // // // //   useEffect(() => {
// // // // // //     const token = localStorage.getItem("token");
// // // // // //     const savedRole = (localStorage.getItem("role") || "user").toLowerCase();
// // // // // //     if (token) {
// // // // // //       navigate(savedRole === "admin" ? "/admin" : "/dashboard", { replace: true });
// // // // // //     }
// // // // // //   }, [navigate]);

// // // // // //   const loginUser = async () => {
// // // // // //     if (!email || !password) {
// // // // // //       alert("Please enter email and password");
// // // // // //       return;
// // // // // //     }

// // // // // //     try {
// // // // // //       const res = await API.post("/auth/login", { email, password, role });
// // // // // //       const token = res?.data?.token;
// // // // // //       const serverRole = (res?.data?.user?.role || res?.data?.role || role || "user")
// // // // // //         .toString()
// // // // // //         .toLowerCase();

// // // // // //       if (!token) {
// // // // // //         alert("Login failed: token not returned from server");
// // // // // //         return;
// // // // // //       }

// // // // // //       localStorage.setItem("token", token);
// // // // // //       localStorage.setItem("role", serverRole);

// // // // // //       navigate(serverRole === "admin" ? "/admin" : "/dashboard", { replace: true });
// // // // // //     } catch (err) {
// // // // // //       console.error("Login error:", err?.response?.status, err?.response?.data || err?.message);
// // // // // //       alert(err?.response?.data?.message || "Invalid credentials or server error");
// // // // // //     }
// // // // // //   };

// // // // // //   return (
// // // // // //     <div className="login-wrapper">
// // // // // //       <div className="login-box" role="form" aria-label="Login form">
// // // // // //         <h1>Expense Tracker System</h1>
// // // // // //         <p className="subtitle">Welcome back! Please log in to continue</p>

// // // // // //         <form
// // // // // //           onSubmit={(e) => {
// // // // // //             e.preventDefault();
// // // // // //             loginUser();
// // // // // //           }}
// // // // // //         >
// // // // // //           <label htmlFor="email" className="sr-only">
// // // // // //             Email Address
// // // // // //           </label>
// // // // // //           <input
// // // // // //             id="email"
// // // // // //             type="email"
// // // // // //             placeholder="Email Address"
// // // // // //             value={email}
// // // // // //             onChange={(e) => setEmail(e.target.value)}
// // // // // //             autoComplete="email"
// // // // // //             required
// // // // // //           />

// // // // // //           <label htmlFor="password" className="sr-only">
// // // // // //             Password
// // // // // //           </label>
// // // // // //           <input
// // // // // //             id="password"
// // // // // //             type="password"
// // // // // //             placeholder="Password"
// // // // // //             value={password}
// // // // // //             onChange={(e) => setPassword(e.target.value)}
// // // // // //             autoComplete="current-password"
// // // // // //             required
// // // // // //           />

// // // // // //           {/* Optional role selection (you can hide/remove this if the backend dictates role) */}
// // // // // //           <div className="role-select" aria-label="Select role">
// // // // // //             <label>
// // // // // //               <input
// // // // // //                 type="radio"
// // // // // //                 name="role"
// // // // // //                 value="user"
// // // // // //                 checked={role === "user"}
// // // // // //                 onChange={(e) => setRole(e.target.value)}
// // // // // //               />
// // // // // //               User
// // // // // //             </label>
// // // // // //             <label>
// // // // // //               <input
// // // // // //                 type="radio"
// // // // // //                 name="role"
// // // // // //                 value="admin"
// // // // // //                 checked={role === "admin"}
// // // // // //                 onChange={(e) => setRole(e.target.value)}
// // // // // //               />
// // // // // //               Admin
// // // // // //             </label>
// // // // // //           </div>

// // // // // //           <button type="submit">LOGIN</button>
// // // // // //         </form>

// // // // // //         <p className="signup-link">
// // // // // //           Don’t have an account? <Link to="/register">Sign Up</Link>
// // // // // //         </p>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // }


// // // // // import { useEffect, useState } from "react";
// // // // // import { useNavigate, Link } from "react-router-dom";
// // // // // import API from "../api/api";
// // // // // import "../styles/login.css";

// // // // // export default function Login() {
// // // // //   const [email, setEmail] = useState("");
// // // // //   const [password, setPassword] = useState("");
// // // // //   const [role, setRole] = useState("");
// // // // //   const navigate = useNavigate();

// // // // //   useEffect(() => {
// // // // //     const token = localStorage.getItem("token");
// // // // //     const savedRole = (localStorage.getItem("role") || "user").toLowerCase();
// // // // //     if (token) {
// // // // //       navigate(savedRole === "admin" ? "/admin" : "/dashboard", { replace: true });
// // // // //     }
// // // // //   }, [navigate]);

// // // // //   const loginUser = async () => {
// // // // //     if (!email || !password) {
// // // // //       alert("Please enter email and password");
// // // // //       return;
// // // // //     }

// // // // //     try {
// // // // //       const res = await API.post("/auth/login", { email, password, role });
// // // // //       const token = res?.data?.token;
// // // // //       const serverRole = (res?.data?.user?.role || res?.data?.role || role || "user")
// // // // //         .toString()
// // // // //         .toLowerCase();

// // // // //       if (!token) {
// // // // //         alert("Login failed: token not returned from server");
// // // // //         return;
// // // // //       }

// // // // //       localStorage.setItem("token", token);
// // // // //       localStorage.setItem("role", serverRole);

// // // // //       navigate(serverRole === "admin" ? "/admin" : "/dashboard", { replace: true });
// // // // //     } catch (err) {
// // // // //       console.error("Login error:", err?.response?.status, err?.response?.data || err?.message);
// // // // //       alert(err?.response?.data?.message || "Invalid credentials or server error");
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div className="login-wrapper">
// // // // //       <div className="login-box" role="form" aria-label="Login form">
// // // // //         {/* --- Attractive title with icon --- */}
// // // // //         <div className="app-title" aria-label="Expense Tracker System">
// // // // //           <span className="app-icon" aria-hidden="true">
// // // // //             {/* Wallet/expense icon (inline SVG, no extra packages required) */}
// // // // //             <svg
// // // // //               width="32"
// // // // //               height="32"
// // // // //               viewBox="0 0 24 24"
// // // // //               fill="none"
// // // // //               xmlns="http://www.w3.org/2000/svg"
// // // // //               role="img"
// // // // //             >
// // // // //               <path
// // // // //                 d="M3 7.5C3 6.12 4.12 5 5.5 5H15.75C16.44 5 17 5.56 17 6.25C17 6.94 16.44 7.5 15.75 7.5H5.5C4.12 7.5 3 6.38 3 5V18.5C3 19.88 4.12 21 5.5 21H18.5C19.88 21 21 19.88 21 18.5V13.75C21 12.23 19.77 11 18.25 11H15.75C15.06 11 14.5 10.44 14.5 9.75C14.5 9.06 15.06 8.5 15.75 8.5H18.25C20.87 8.5 23 10.63 23 13.25V18.5C23 20.99 20.99 23 18.5 23H5.5C3.01 23 1 20.99 1 18.5V7.5Z"
// // // // //                 fill="#1976d2"
// // // // //               />
// // // // //               <circle cx="18" cy="15.5" r="1.5" fill="#1976d2" />
// // // // //             </svg>
// // // // //           </span>
// // // // //           <h1 className="gradient-title">
// // // // //             Expense Tracker <span className="title-accent">System</span>
// // // // //           </h1>
// // // // //         </div>

// // // // //         <p className="subtitle">Welcome back! Please log in to continue</p>

// // // // //         <form
// // // // //           onSubmit={(e) => {
// // // // //             e.preventDefault();
// // // // //             loginUser();
// // // // //           }}
// // // // //         >
// // // // //           <label htmlFor="email" className="sr-only">
// // // // //             Email Address
// // // // //           </label>
// // // // //           <input
// // // // //             id="email"
// // // // //             type="email"
// // // // //             placeholder="Email Address"
// // // // //             value={email}
// // // // //             onChange={(e) => setEmail(e.target.value)}
// // // // //             autoComplete="email"
// // // // //             required
// // // // //           />

// // // // //           <label htmlFor="password" className="sr-only">
// // // // //             Password
// // // // //           </label>
// // // // //           <input
// // // // //             id="password"
// // // // //             type="password"
// // // // //             placeholder="Password"
// // // // //             value={password}
// // // // //             onChange={(e) => setPassword(e.target.value)}
// // // // //             autoComplete="current-password"
// // // // //             required
// // // // //           />

// // // // //           <div className="role-select" aria-label="Select role">
// // // // //             <label>
// // // // //               <input
// // // // //                 type="radio"
// // // // //                 name="role"
// // // // //                 value="user"
// // // // //                 checked={role === "user"}
// // // // //                 onChange={(e) => setRole(e.target.value)}
// // // // //               />
// // // // //               User
// // // // //             </label>
// // // // //             <label>
// // // // //               <input
// // // // //                 type="radio"
// // // // //                 name="role"
// // // // //                 value="admin"
// // // // //                 checked={role === "admin"}
// // // // //                 onChange={(e) => setRole(e.target.value)}
// // // // //               />
// // // // //               Admin
// // // // //             </label>
// // // // //           </div>

// // // // //           <button type="submit">LOGIN</button>
// // // // //         </form>

// // // // //         <p className="signup-link">
// // // // //           Don’t have an account? <Link to="/register">Sign Up</Link>
// // // // //         </p>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // import { useEffect, useState } from "react";
// // // // import { useNavigate, Link } from "react-router-dom";
// // // // import API from "../api/api";
// // // // import "../styles/login.css";

// // // // export default function Login() {
// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const [role, setRole] = useState("");
// // // //   const navigate = useNavigate();

// // // //   useEffect(() => {
// // // //     const token = localStorage.getItem("token");
// // // //     const savedRole = (localStorage.getItem("role") || "user").toLowerCase();
// // // //     if (token) {
// // // //       navigate(savedRole === "admin" ? "/admin" : "/dashboard", { replace: true });
// // // //     }
// // // //   }, [navigate]);

// // // //   const loginUser = async () => {
// // // //     if (!email || !password) {
// // // //       alert("Please enter email and password");
// // // //       return;
// // // //     }

// // // //     try {
// // // //       const res = await API.post("/auth/login", { email, password, role });
// // // //       const token = res?.data?.token;
// // // //       const serverRole = (res?.data?.user?.role || res?.data?.role || role || "user")
// // // //         .toString()
// // // //         .toLowerCase();

// // // //       if (!token) {
// // // //         alert("Login failed: token not returned from server");
// // // //         return;
// // // //       }

// // // //       localStorage.setItem("token", token);
// // // //       localStorage.setItem("role", serverRole);

// // // //       navigate(serverRole === "admin" ? "/admin" : "/dashboard", { replace: true });
// // // //     } catch (err) {
// // // //       console.error("Login error:", err?.response?.status, err?.response?.data || err?.message);
// // // //       alert(err?.response?.data?.message || "Invalid credentials or server error");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="login-wrapper">
// // // //       <div className="login-box" role="form" aria-label="Login form">

// // // //         {/* --- Bold, single-line title with enhanced icon --- */}
// // // //         <div className="app-title" aria-label="Expense Tracker System">
// // // //           <span className="app-icon" aria-hidden="true">
// // // //             {/* Enhanced rupee/wallet icon (inline SVG) */}
// // // //             <svg
// // // //               width="34"
// // // //               height="34"
// // // //               viewBox="0 0 24 24"
// // // //               fill="none"
// // // //               xmlns="http://www.w3.org/2000/svg"
// // // //               role="img"
// // // //             >
// // // //               <defs>
// // // //                 <linearGradient id="gradIcon" x1="0" y1="0" x2="1" y2="1">
// // // //                   <stop offset="0%" stopColor="#1976d2" />
// // // //                   <stop offset="100%" stopColor="#7e57c2" />
// // // //                 </linearGradient>
// // // //               </defs>
// // // //               <path
// // // //                 d="M3 7.5C3 6.12 4.12 5 5.5 5H15.5C16.88 5 18 6.12 18 7.5V8.5H18.5C20.43 8.5 22 10.07 22 12V18.5C22 20.43 20.43 22 18.5 22H5.5C3.57 22 2 20.43 2 18.5V7.5Z"
// // // //                 fill="url(#gradIcon)"
// // // //               />
// // // //               <circle cx="18.2" cy="14.8" r="1.5" fill="#fff" />
// // // //             </svg>
// // // //           </span>

// // // //           {/* Single line, super-bold gradient title */}
// // // //           <h1 className="gradient-title">
// // // //             EXPENSE TRACKER <span className="title-accent">SYSTEM</span>
// // // //           </h1>
// // // //         </div>

// // // //         <p className="subtitle">Welcome back! Please log in to continue</p>

// // // //         <form
// // // //           onSubmit={(e) => {
// // // //             e.preventDefault();
// // // //             loginUser();
// // // //           }}
// // // //         >
// // // //           <label htmlFor="email" className="sr-only">Email Address</label>
// // // //           <input
// // // //             id="email"
// // // //             type="email"
// // // //             placeholder="Email Address"
// // // //             value={email}
// // // //             onChange={(e) => setEmail(e.target.value)}
// // // //             autoComplete="email"
// // // //             required
// // // //           />

// // // //           <label htmlFor="password" className="sr-only">Password</label>
// // // //           <input
// // // //             id="password"
// // // //             type="password"
// // // //             placeholder="Password"
// // // //             value={password}
// // // //             onChange={(e) => setPassword(e.target.value)}
// // // //             autoComplete="current-password"
// // // //             required
// // // //           />

// // // //           <div className="role-select" aria-label="Select role">
// // // //             <label>
// // // //               <input
// // // //                 type="radio"
// // // //                 name="role"
// // // //                 value="user"
// // // //                 checked={role === "user"}
// // // //                 onChange={(e) => setRole(e.target.value)}
// // // //               />
// // // //               User
// // // //             </label>
// // // //             <label>
// // // //               <input
// // // //                 type="radio"
// // // //                 name="role"
// // // //                 value="admin"
// // // //                 checked={role === "admin"}
// // // //                 onChange={(e) => setRole(e.target.value)}
// // // //               />
// // // //               Admin
// // // //             </label>
// // // //           </div>

// // // //           <button type="submit">LOGIN</button>
// // // //         </form>

// // // //         {/* Highlighted signup banner */}
// // // //         <div className="signup-highlight">
// // // //           <span className="signup-text">Don’t have an account?</span>
// // // //           <Link to="/register" className="signup-cta">Sign Up</Link>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }


// // // import { useEffect, useState } from "react";
// // // import { useNavigate, Link } from "react-router-dom";
// // // import API from "../api/api";
// // // import "../styles/login.css";

// // // export default function Login() {
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [role, setRole] = useState(""); // we'll default to "user" on submit if none chosen
// // //   const navigate = useNavigate();

// // //   // Redirect if already logged in
// // //   useEffect(() => {
// // //     const token = localStorage.getItem("token");
// // //     const savedRole = (localStorage.getItem("role") || "user").toLowerCase();
// // //     if (token) {
// // //       navigate(savedRole === "admin" ? "/admin" : "/dashboard", { replace: true });
// // //     }
// // //   }, [navigate]);

// // //   const loginUser = async () => {
// // //     if (!email || !password) {
// // //       alert("Please enter email and password");
// // //       return;
// // //     }

// // //     const selectedRole = (role || "user").toLowerCase(); // default to user

// // //     try {
// // //       const res = await API.post("/auth/login", { email, password, role: selectedRole });
// // //       const token = res?.data?.token;
// // //       const serverRole = (res?.data?.user?.role || res?.data?.role || selectedRole)
// // //         .toString()
// // //         .toLowerCase();

// // //       if (!token) {
// // //         alert("Login failed: token not returned from server");
// // //         return;
// // //       }

// // //       localStorage.setItem("token", token);
// // //       localStorage.setItem("role", serverRole);
// // //       navigate(serverRole === "admin" ? "/admin" : "/dashboard", { replace: true });
// // //     } catch (err) {
// // //       console.error("Login error:", err?.response?.status, err?.response?.data || err?.message);
// // //       alert(err?.response?.data?.message || "Invalid credentials or server error");
// // //     }
// // //   };

// // //   // Optional keyboard navigation for accessibility
// // //   const onRoleKeyDown = (e) => {
// // //     if (e.key === "ArrowRight" || e.key === "d") setRole("admin");
// // //     if (e.key === "ArrowLeft" || e.key === "a") setRole("user");
// // //     if (e.key === "Enter" && role) document.getElementById("login-submit")?.click();
// // //   };

// // //   return (
// // //     <div className="login-wrapper">
// // //       <div className="login-box" role="form" aria-label="Login form">
// // //         {/* --- Bold, single-line title with animated icon --- */}
// // //         <div className="app-title" aria-label="Expense Tracker System">
// // //           <span className="app-icon" aria-hidden="true">
// // //             {/* Animated wallet + rupee coin icon (inline SVG) */}
// // //             <svg
// // //               width="44"
// // //               height="44"
// // //               viewBox="0 0 48 48"
// // //               xmlns="http://www.w3.org/2000/svg"
// // //               role="img"
// // //               className="wallet-icon"
// // //             >
// // //               <defs>
// // //                 <linearGradient id="gradBlue" x1="0" y1="0" x2="1" y2="1">
// // //                   <stop offset="0%" stopColor="#0d47a1" />
// // //                   <stop offset="50%" stopColor="#1976d2" />
// // //                   <stop offset="100%" stopColor="#7e57c2" />
// // //                 </linearGradient>
// // //                 <linearGradient id="gradGreen" x1="0" y1="0" x2="1" y2="1">
// // //                   <stop offset="0%" stopColor="#43a047" />
// // //                   <stop offset="100%" stopColor="#66bb6a" />
// // //                 </linearGradient>
// // //               </defs>
// // //               {/* Wallet base */}
// // //               <rect x="6" y="14" width="30" height="20" rx="6" fill="url(#gradBlue)" />
// // //               <rect x="8" y="18" width="26" height="12" rx="4" fill="#ffffff" opacity="0.9" />
// // //               {/* Coin (animated) */}
// // //               <circle cx="38" cy="16" r="7" className="coin" fill="url(#gradGreen)" />
// // //               {/* Rupee mark on coin */}
// // //               <path
// // //                 d="M35 14h6M35 17h6M35 17c0 3 2 5 6 5"
// // //                 stroke="#fff"
// // //                 strokeWidth="1.6"
// // //                 strokeLinecap="round"
// // //                 fill="none"
// // //               />
// // //             </svg>
// // //           </span>

// // //           <h1 className="gradient-title">
// // //             EXPENSE TRACKER <span className="title-accent">SYSTEM</span>
// // //           </h1>
// // //         </div>

// // //         <p className="subtitle">Welcome back! Please log in to continue</p>

// // //         {/* --- Enhanced role selector (segmented control) --- */}
// // //         <div
// // //           className={`role-toggle ${role || "user"}`}
// // //           role="radiogroup"
// // //           aria-label="Select role"
// // //           onKeyDown={onRoleKeyDown}
// // //           tabIndex={0}
// // //         >
// // //           <button
// // //             type="button"
// // //             className={`role-option ${role === "user" ? "active" : ""}`}
// // //             role="radio"
// // //             aria-checked={role === "user"}
// // //             onClick={() => setRole("user")}
// // //           >
// // //             <span className="role-icon user-icon" aria-hidden="true">
// // //               {/* user silhouette */}
// // //               <svg viewBox="0 0 24 24" width="20" height="20">
// // //                 <circle cx="12" cy="8" r="4" fill="#1976d2" />
// // //                 <path d="M4 20c0-4 4-6 8-6s8 2 8 6" fill="#1976d2" opacity="0.35" />
// // //               </svg>
// // //             </span>
// // //             <span>User</span>
// // //           </button>

// // //           <button
// // //             type="button"
// // //             className={`role-option ${role === "admin" ? "active" : ""}`}
// // //             role="radio"
// // //             aria-checked={role === "admin"}
// // //             onClick={() => setRole("admin")}
// // //           >
// // //             <span className="role-icon admin-icon" aria-hidden="true">
// // //               {/* shield/star admin */}
// // //               <svg viewBox="0 0 24 24" width="20" height="20">
// // //                 <path d="M12 2l7 4v6c0 5-3.5 7.5-7 8-3.5-.5-7-3-7-8V6l7-4z" fill="#7e57c2" />
// // //                 <path d="M12 7l1.2 2.6 2.8.3-2.1 1.8.7 2.7-2.6-1.4-2.6 1.4.7-2.7-2.1-1.8 2.8-.3L12 7z" fill="#fff" />
// // //               </svg>
// // //             </span>
// // //             <span>Admin</span>
// // //           </button>

// // //           {/* Sliding indicator */}
// // //           <span className={`role-indicator ${role === "admin" ? "right" : "left"}`} />
// // //         </div>

// // //         {/* Status banner: shows current role */}
// // //         <div className={`role-status ${role || "user"}`}>
// // //           You are logging in as <strong>{(role || "user").toUpperCase()}</strong>
// // //         </div>

// // //         <form
// // //           onSubmit={(e) => {
// // //             e.preventDefault();
// // //             loginUser();
// // //           }}
// // //         >
// // //           <label htmlFor="email" className="sr-only">Email Address</label>
// // //           <input
// // //             id="email"
// // //             type="email"
// // //             placeholder="Email Address"
// // //             value={email}
// // //             onChange={(e) => setEmail(e.target.value)}
// // //             autoComplete="email"
// // //             required
// // //           />

// // //           <label htmlFor="password" className="sr-only">Password</label>
// // //           <input
// // //             id="password"
// // //             type="password"
// // //             placeholder="Password"
// // //             value={password}
// // //             onChange={(e) => setPassword(e.target.value)}
// // //             autoComplete="current-password"
// // //             required
// // //           />

// // //           <button id="login-submit" type="submit">LOGIN</button>
// // //         </form>

// // //         <div className="signup-highlight">
// // //           <span className="signup-text">Don’t have an account?</span>
// // //           <Link to="/register" className="signup-cta">Sign Up</Link>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }


// // import { useEffect, useState } from "react";
// // import { useNavigate, Link } from "react-router-dom";
// // import API from "../api/api";
// // import "../styles/login.css";

// // export default function Login() {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [role, setRole] = useState(""); // default to user if not chosen
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     const token = localStorage.getItem("token");
// //     const savedRole = (localStorage.getItem("role") || "user").toLowerCase();
// //     if (token) {
// //       navigate(savedRole === "admin" ? "/admin" : "/dashboard", { replace: true });
// //     }
// //   }, [navigate]);

// //   const loginUser = async () => {
// //     if (!email || !password) {
// //       alert("Please enter email and password");
// //       return;
// //     }

// //     const selectedRole = (role || "user").toLowerCase();

// //     try {
// //       const res = await API.post("/auth/login", { email, password, role: selectedRole });
// //       const token = res?.data?.token;
// //       const serverRole = (res?.data?.user?.role || res?.data?.role || selectedRole)
// //         .toString()
// //         .toLowerCase();

// //       if (!token) {
// //         alert("Login failed: token not returned from server");
// //         return;
// //       }

// //       localStorage.setItem("token", token);
// //       localStorage.setItem("role", serverRole);
// //       navigate(serverRole === "admin" ? "/admin" : "/dashboard", { replace: true });
// //     } catch (err) {
// //       console.error("Login error:", err?.response?.status, err?.response?.data || err?.message);
// //       alert(err?.response?.data?.message || "Invalid credentials or server error");
// //     }
// //   };

// //   const onRoleKeyDown = (e) => {
// //     if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") setRole("admin");
// //     if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") setRole("user");
// //     if (e.key === "Enter" && (role || "user")) document.getElementById("login-submit")?.click();
// //   };

// //   return (
// //     <div className="login-wrapper">
// //       <div className="login-box" role="form" aria-label="Login form">
// //         {/* Title row: compact, single-line, professional */}
// //         <div className="app-title" aria-label="Expense Tracker System">
// //           <span className="app-icon" aria-hidden="true">
// //             {/* Minimal finance icon (card + rupee) with subtle animation */}
// //             <svg
// //               width="36"
// //               height="36"
// //               viewBox="0 0 24 24"
// //               xmlns="http://www.w3.org/2000/svg"
// //               role="img"
// //               className="finance-icon"
// //             >
// //               <defs>
// //                 <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
// //                   <stop offset="0%" stopColor="#4f8ad9" />
// //                   <stop offset="100%" stopColor="#7e57c2" />
// //                 </linearGradient>
// //               </defs>
// //               {/* Card */}
// //               <rect x="3" y="6.5" width="14" height="10" rx="2.5" fill="url(#cardGrad)" />
// //               <rect x="5" y="8.5" width="10" height="1.2" rx="0.6" fill="#ffffff" opacity="0.85" />
// //               <rect x="5" y="11" width="5.5" height="1.2" rx="0.6" fill="#ffffff" opacity="0.7" />
// //               {/* Rupee coin (animated) */}
// //               <circle cx="19" cy="10" r="3.5" className="coin" fill="#43a047" />
// //               <path d="M17.8 9.2h2.4M17.8 10.2h2.4M17.8 10.2c0 1.2.8 2 2.4 2"
// //                 stroke="#fff" strokeWidth="0.8" strokeLinecap="round" fill="none" />
// //             </svg>
// //           </span>
// //           <h1 className="gradient-title">
// //             Expense Tracker <span className="title-accent">System</span>
// //           </h1>
// //         </div>

// //         <p className="subtitle">Sign in to continue</p>

// //         {/* Compact segmented role selector */}
// //         <div
// //           className={`role-toggle ${role || "user"}`}
// //           role="radiogroup"
// //           aria-label="Select role"
// //           onKeyDown={onRoleKeyDown}
// //           tabIndex={0}
// //         >
// //           <button
// //             type="button"
// //             className={`role-option ${role === "user" ? "active" : ""}`}
// //             role="radio"
// //             aria-checked={role === "user"}
// //             onClick={() => setRole("user")}
// //           >
// //             <span className="role-icon user-icon" aria-hidden="true">
// //               <svg viewBox="0 0 24 24" width="16" height="16">
// //                 <circle cx="12" cy="8" r="3.5" fill="currentColor" />
// //                 <path d="M5 19c0-3.4 3.6-5.1 7-5.1s7 1.7 7 5.1" fill="currentColor" opacity="0.35" />
// //               </svg>
// //             </span>
// //             <span>User</span>
// //           </button>

// //           <button
// //             type="button"
// //             className={`role-option ${role === "admin" ? "active" : ""}`}
// //             role="radio"
// //             aria-checked={role === "admin"}
// //             onClick={() => setRole("admin")}
// //           >
// //             <span className="role-icon admin-icon" aria-hidden="true">
// //               <svg viewBox="0 0 24 24" width="16" height="16">
// //                 <path d="M12 2l7 4v6c0 4.4-3.2 7-7 7s-7-2.6-7-7V6l7-4z" fill="currentColor" />
// //                 <circle cx="12" cy="12" r="2.2" fill="#fff" opacity="0.9" />
// //               </svg>
// //             </span>
// //             <span>Admin</span>
// //           </button>

// //           <span className={`role-indicator ${role === "admin" ? "right" : "left"}`} />
// //         </div>

// //         <div className={`role-status ${role || "user"}`}>
// //           Logging in as <strong>{(role || "user").toUpperCase()}</strong>
// //         </div>

// //         <form
// //           onSubmit={(e) => {
// //             e.preventDefault();
// //             loginUser();
// //           }}
// //         >
// //           <label htmlFor="email" className="sr-only">Email Address</label>
// //           <input
// //             id="email"
// //             type="email"
// //             placeholder="Email Address"
// //             value={email}
// //             onChange={(e) => setEmail(e.target.value)}
// //             autoComplete="email"
// //             required
// //           />

// //           <label htmlFor="password" className="sr-only">Password</label>
// //           <input
// //             id="password"
// //             type="password"
// //             placeholder="Password"
// //             value={password}
// //             onChange={(e) => setPassword(e.target.value)}
// //             autoComplete="current-password"
// //             required
// //           />

// //           <button id="login-submit" type="submit">Login</button>
// //         </form>

// //         <div className="signup-highlight">
// //           <span className="signup-text">Don’t have an account?</span>
// //           <Link to="/register" className="signup-cta">Create one</Link>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }




// import { useEffect, useState } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import API from "../api/api";
// import "../styles/login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState(""); // default to "user" if not chosen
//   const navigate = useNavigate();

//   // If already logged in, skip login page
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const savedRole = (localStorage.getItem("role") || "user").toLowerCase();
//     if (token) {
//       navigate(savedRole === "admin" ? "/admin" : "/dashboard", { replace: true });
//     }
//   }, [navigate]);

//   const loginUser = async () => {
//     if (!email || !password) {
//       alert("Please enter email and password");
//       return;
//     }

//     const selectedRole = (role || "user").toLowerCase();

//     try {
//       const res = await API.post("/auth/login", { email, password, role: selectedRole });
//       const token = res?.data?.token;
//       const serverRole = (res?.data?.user?.role || res?.data?.role || selectedRole)
//         .toString()
//         .toLowerCase();

//       if (!token) {
//         alert("Login failed: token not returned from server");
//         return;
//       }

//       localStorage.setItem("token", token);
//       localStorage.setItem("role", serverRole);

//       // Show success splash before redirecting to dashboard/admin
//       navigate("/success", {
//         replace: true,
//         state: {
//           role: serverRole,
//           next: serverRole === "admin" ? "/admin" : "/dashboard",
//         },
//       });
//     } catch (err) {
//       console.error("Login error:", err?.response?.status, err?.response?.data || err?.message);
//       alert(err?.response?.data?.message || "Invalid credentials or server error");
//     }
//   };

//   const onRoleKeyDown = (e) => {
//     const key = e.key.toLowerCase();
//     if (key === "arrowright" || key === "d") setRole("admin");
//     if (key === "arrowleft" || key === "a") setRole("user");
//     if (key === "enter") loginUser();
//   };

//   return (
//     <div className="magic-bg">
//       <div className="glass-card login-card" role="form" aria-label="Login form">
//         {/* Title with icon — matches the reference style */}
//         <div className="title-row">
//           <span className="brand-icon" aria-hidden="true">
//             {/* Rounded badge + embedded icon */}
//             <svg width="28" height="28" viewBox="0 0 24 24" className="brand-svg">
//               <defs>
//                 <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
//                   <stop offset="0%" stopColor="#3fa9f5" />
//                   <stop offset="100%" stopColor="#7e57c2" />
//                 </linearGradient>
//               </defs>
//               <rect x="3.5" y="6" width="12.5" height="9.5" rx="2.4" fill="url(#brandGrad)" />
//               <rect x="5.3" y="8.1" width="8.8" height="1.1" rx="0.5" fill="#fff" opacity="0.9" />
//               <circle cx="18.5" cy="10" r="3.2" className="brand-coin" fill="#43a047" />
//               <path d="M17.2 9.2h2.6M17.2 10.2h2.6M17.2 10.2c0 1.2.9 2 2.6 2"
//                     stroke="#fff" strokeWidth="0.8" strokeLinecap="round" fill="none" />
//             </svg>
//           </span>
//           <h1 className="title-text">
//             <span className="title-primary">Expense Tracker</span>{" "}
//             <span className="title-secondary">System</span>
//           </h1>
//         </div>

//         <p className="subtitle">Welcome back! Please log in to continue</p>

//         {/* Segmented role selector (User/Admin) */}
//         <div
//           className={`role-toggle ${role || "user"}`}
//           role="radiogroup"
//           aria-label="Select role"
//           tabIndex={0}
//           onKeyDown={onRoleKeyDown}
//         >
//           <button
//             type="button"
//             className={`role-chip ${role !== "admin" ? "active" : ""}`}
//             role="radio"
//             aria-checked={role !== "admin"}
//             onClick={() => setRole("user")}
//           >
//             <span className="chip-icon">
//               <svg viewBox="0 0 24 24" width="16" height="16">
//                 <circle cx="12" cy="8" r="3.4" fill="#fff" />
//                 <path d="M5 19c0-3.3 3.6-5 7-5s7 1.7 7 5" fill="#fff" opacity="0.4" />
//               </svg>
//             </span>
//             User
//           </button>
//           <button
//             type="button"
//             className={`role-chip ${role === "admin" ? "active" : ""}`}
//             role="radio"
//             aria-checked={role === "admin"}
//             onClick={() => setRole("admin")}
//           >
//             <span className="chip-icon">
//               {/* location-shield blend like the screenshot */}
//               <svg viewBox="0 0 24 24" width="16" height="16">
//                 <path d="M12 2l7 4v6c0 4.4-3.2 7-7 7s-7-2.6-7-7V6l7-4z" fill="#fff" />
//                 <circle cx="12" cy="12" r="2.3" fill="#7e57c2" opacity="0.9" />
//               </svg>
//             </span>
//             Admin
//           </button>
//           <span className={`chip-indicator ${role === "admin" ? "right" : "left"}`} />
//         </div>

//         {/* Status line */}
//         <div className="role-status">
//           You are logging in as <strong>{(role || "user").toUpperCase()}</strong>
//         </div>

//         <form
//           onSubmit={(e) => {
//             e.preventDefault();
//             loginUser();
//           }}
//         >
//           <label htmlFor="email" className="sr-only">Email Address</label>
//           <input
//             id="email"
//             type="email"
//             placeholder="Email Address"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             autoComplete="email"
//             className="glass-input"
//             required
//           />

//           <label htmlFor="password" className="sr-only">Password</label>
//           <input
//             id="password"
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             autoComplete="current-password"
//             className="glass-input"
//             required
//           />

//           <button type="submit" className="primary-btn">LOGIN</button>
//         </form>

//         <div className="signup-row">
//           <span>Don’t have an account?</span>
//           <Link to="/register" className="secondary-btn">Register</Link>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import "../styles/login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(""); // default to "user" if not selected
  const navigate = useNavigate();

  // If already logged in, skip login page
  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedRole = (localStorage.getItem("role") || "user").toLowerCase();
    if (token) {
      navigate(savedRole === "admin" ? "/admin" : "/dashboard", { replace: true });
    }
  }, [navigate]);

  const loginUser = async () => {
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    const selectedRole = (role || "user").toLowerCase();

    try {
      const res = await API.post("/auth/login", { email, password, role: selectedRole });
      const token = res?.data?.token;
      const serverRole = (res?.data?.user?.role || res?.data?.role || selectedRole)
        .toString()
        .toLowerCase();

      if (!token) {
        alert("Login failed: token not returned from server");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("role", serverRole);

      // ✅ Directly navigate to dashboard/admin (no success splash)
      navigate(serverRole === "admin" ? "/admin" : "/dashboard", { replace: true });
    } catch (err) {
      console.error("Login error:", err?.response?.status, err?.response?.data || err?.message);
      alert(err?.response?.data?.message || "Invalid credentials or server error");
    }
  };

  const onRoleKeyDown = (e) => {
    const key = e.key.toLowerCase();
    if (key === "arrowright" || key === "d") setRole("admin");
    if (key === "arrowleft" || key === "a") setRole("user");
    if (key === "enter") loginUser();
  };

  return (
    <div className="magic-bg">
      <div className="glass-card login-card" role="form" aria-label="Login form">
        {/* Title row with icon — matches screenshot style */}
        <div className="title-row">
          <span className="brand-icon" aria-hidden="true">
            {/* Rounded badge with wallet+coin */}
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
              <path d="M17.2 9.2h2.6M17.2 10.2h2.6M17.2 10.2c0 1.2.9 2 2.6 2"
                    stroke="#fff" strokeWidth="0.8" strokeLinecap="round" fill="none" />
            </svg>
          </span>

          <h1 className="title-text">
            <span className="title-primary">Expense Tracker</span>{" "}
            <span className="title-secondary">System</span>
          </h1>
        </div>

        <p className="subtitle">Welcome back! Please log in to continue</p>

        {/* Segmented toggle (User / Admin) */}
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

          {/* Glowing seam and sliding indicator */}
          <span className="chip-separator" />
          <span className={`chip-indicator ${role === "admin" ? "right" : "left"}`} />
        </div>

        {/* Status line */}
        <div className="role-status">
          You are logging in as <strong>{(role || "user").toUpperCase()}</strong>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            loginUser();
          }}
        >
          <label htmlFor="email" className="sr-only">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            className="glass-input"
            required
          />

          <label htmlFor="password" className="sr-only">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            className="glass-input"
            required
          />

          <button type="submit" className="primary-btn">LOGIN</button>
        </form>

        {/* Register pill inside light glass row */}
        <div className="signup-row">
          <span>Don’t have an account?</span>
          <Link to="/register" className="secondary-btn">Register</Link>
        </div>
      </div>
    </div>
  );
}
