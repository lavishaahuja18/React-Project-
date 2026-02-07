// // // // // import { useEffect, useState } from "react";
// // // // // import API from "../services/api";
 
// // // // // function Dashboard() {
// // // // //   const [expenses, setExpenses] = useState([]);
// // // // //   const [income, setIncome] = useState([]);
 
// // // // //   useEffect(() => {
// // // // //     API.get("/expenses").then(res => setExpenses(res.data));
// // // // //     API.get("/income").then(res => setIncome(res.data));
// // // // //   }, []);
 
// // // // //   const totalExpense = expenses.reduce((a, b) => a + b.amount, 0);
// // // // //   const totalIncome = income.reduce((a, b) => a + b.amount, 0);
 
// // // // //   return (
// // // // //     <>
// // // // //       <h2>Dashboard</h2>
// // // // //       <p>Total Income: ₹{totalIncome}</p>
// // // // //       <p>Total Expense: ₹{totalExpense}</p>
// // // // //       <p>Balance: ₹{totalIncome - totalExpense}</p>
// // // // //     </>
// // // // //   );
// // // // // }
 
// // // // // export default Dashboard;
 
// // // // import React, { useEffect, useState } from "react";
// // // // import API from "../services/api";
// // // // import { useNavigate } from "react-router-dom";
// // // // import "../styles/Dashboard.css";
 
 
// // // // const Dashboard = () => {
// // // //   const [expenses, setExpenses] = useState([]);
// // // //   const [income, setIncome] = useState([]);
// // // //   const navigate = useNavigate();
 
// // // //   useEffect(() => {
// // // //     fetchData();
// // // //   }, []);
 
// // // //   const fetchData = async () => {
// // // //     try {
// // // //       const expRes = await API.get("/expenses");   // user expenses
// // // //       const incRes = await API.get("/income");     // user income
// // // //       setExpenses(expRes.data);
// // // //       setIncome(incRes.data);
// // // //     } catch (error) {
// // // //       alert("Error loading data");
// // // //     }
// // // //   };
 
// // // //   const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);
// // // //   const totalIncome = income.reduce((sum, i) => sum + i.amount, 0);
// // // //   const balance = totalIncome - totalExpense;
 
// // // //   return (
// // // //     <div>
// // // //       <h2>User Dashboard</h2>
 
// // // //       <p>Total Income: ₹{totalIncome}</p>
// // // //       <p>Total Expense: ₹{totalExpense}</p>
// // // //       <p>Balance: ₹{balance}</p>
 
// // // //       <button onClick={() => navigate("/add-expense")}>Add Expense</button>
// // // //       <button onClick={() => navigate("/add-income")}>Add Income</button>
 
// // // //       <h3>Your Expenses</h3>
// // // //       <ul>
// // // //         {expenses.map((exp) => (
// // // //           <li key={exp._id}>
// // // //             {exp.title} - ₹{exp.amount} ({exp.category})
// // // //           </li>
// // // //         ))}
// // // //       </ul>
 
// // // //       <h3>Your Income</h3>
// // // //       <ul>
// // // //         {income.map((inc) => (
// // // //           <li key={inc._id}>
// // // //             {inc.source} - ₹{inc.amount}
// // // //           </li>
// // // //         ))}
// // // //       </ul>
// // // //     </div>
// // // //   );
// // // // };
 
// // // // export default Dashboard;
 
// // // // import { useState } from "react";
// // // // import API from "../api/api";
// // // // import "../styles/login.css";
 
// // // // export default function Register() {
// // // //   const [form, setForm] = useState({ name: "", email: "", password: "" });
 
// // // //   const register = async () => {
// // // //     await API.post("/auth/register", form);
// // // //     alert("Registered Successfully");
// // // //   };
 
// // // //   return (
// // // //     <div className="login-container">
// // // //       {/* <div className="login-box">
// // // //         <h2>Register</h2>
// // // //         <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
// // // //         <input placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
// // // //         <input type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
// // // //         <button onClick={register}>Register</button>
// // // //       </div> */}

// // // //       <p>This is my dashboard page</p>
// // // //     </div>
// // // //   );
// // // // }
 

// // // import { useEffect, useState } from "react";
// // // import API from "../api/api";
// // // import Navbar from "../components/Navbar";
// // // import "../styles/dashboard.css";
 
// // // export default function Dashboard() {
// // //   const [expenses, setExpenses] = useState([]);
 
// // //   useEffect(() => {
// // //     API.get("/expenses").then((res) => setExpenses(res.data));
// // //   }, []);
 
// // //   return (
// // //     <>
// // //       <Navbar />
// // //       <div className="dashboard">
// // //         <h2>Your Expenses</h2>
// // //         {expenses.map((e) => (
// // //           <div className="card" key={e._id}>
// // //             <p>{e.title} - ₹{e.amount}</p>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </>
// // //   );
// // // }
 

// // // src/pages/Dashboard.jsx
// // import { useEffect, useMemo, useState } from "react";
// // import API from "./services/api"; // your api.js
// // import "./dashboard.css";

// // export default function Dashboard() {
// //   const [income, setIncome] = useState([]);
// //   const [expenses, setExpenses] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [errMsg, setErrMsg] = useState("");
// //   const [search, setSearch] = useState("");

// //   // Fetch lists
// //   useEffect(() => {
// //     const fetchAll = async () => {
// //       setLoading(true);
// //       setErrMsg("");
// //       try {
// //         const [incRes, expRes] = await Promise.all([
// //           API.get("/income"),
// //           API.get("/expenses"),
// //         ]);
// //         setIncome(incRes.data || []);
// //         setExpenses(expRes.data || []);
// //       } catch (err) {
// //         console.error(err);
// //         setErrMsg(
// //           err.response?.status === 404
// //             ? "API route not found. Make sure GET /api/income and /api/expenses exist."
// //             : "Unable to load data. Please try again."
// //         );
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchAll();
// //   }, []);

// //   // Derived totals
// //   const totalIncome = useMemo(
// //     () => income.reduce((sum, i) => sum + Number(i.amount || 0), 0),
// //     [income]
// //   );
// //   const totalExpenses = useMemo(
// //     () => expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0),
// //     [expenses]
// //   );
// //   const balance = useMemo(() => totalIncome - totalExpenses, [totalIncome, totalExpenses]);

// //   // Filtering by search (title/source/category)
// //   const filteredIncome = useMemo(() => {
// //     const q = search.trim().toLowerCase();
// //     if (!q) return income;
// //     return income.filter(
// //       (i) =>
// //         String(i.source || i.title || "").toLowerCase().includes(q) ||
// //         String(i.category || "").toLowerCase().includes(q) ||
// //         String(i.amount || "").toLowerCase().includes(q)
// //     );
// //   }, [income, search]);

// //   const filteredExpenses = useMemo(() => {
// //     const q = search.trim().toLowerCase();
// //     if (!q) return expenses;
// //     return expenses.filter(
// //       (e) =>
// //         String(e.title || "").toLowerCase().includes(q) ||
// //         String(e.category || "").toLowerCase().includes(q) ||
// //         String(e.amount || "").toLowerCase().includes(q)
// //     );
// //   }, [expenses, search]);

// //   // Delete handlers
// //   const deleteIncome = async (id) => {
// //     try {
// //       await API.delete(`/income/${id}`);
// //       setIncome((prev) => prev.filter((i) => i.id !== id && i._id !== id));
// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to delete income");
// //     }
// //   };

// //   const deleteExpense = async (id) => {
// //     try {
// //       await API.delete(`/expenses/${id}`);
// //       setExpenses((prev) => prev.filter((e) => e.id !== id && e._id !== id));
// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to delete expense");
// //     }
// //   };

// //   // Add forms submit handlers (lifted here for simplicity)
// //   const addIncome = async (payload) => {
// //     try {
// //       const res = await API.post("/income", payload);
// //       setIncome((prev) => [res.data, ...prev]); // assume API returns created record
// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to add income");
// //     }
// //   };

// //   const addExpense = async (payload) => {
// //     try {
// //       const res = await API.post("/expenses", payload);
// //       setExpenses((prev) => [res.data, ...prev]);
// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to add expense");
// //     }
// //   };

// //   return (
// //     <div className="dash-wrap">
// //       <div className="dash-toolbar">
// //         <input
// //           className="search-input"
// //           placeholder="Search..."
// //           value={search}
// //           onChange={(e) => setSearch(e.target.value)}
// //         />
// //         <div className="totals">
// //           <span className="balance">Balance: ₹{balance.toLocaleString()}</span>
// //           <span className="income">Total Income: ₹{totalIncome.toLocaleString()}</span>
// //           <span className="expense">Total Exp: ₹{totalExpenses.toLocaleString()}</span>
// //         </div>
// //       </div>

// //       {loading && <div className="muted">Loading...</div>}
// //       {errMsg && <div className="error">{errMsg}</div>}

// //       <div className="grid">
// //         <section className="card">
// //           <h3>Income List</h3>
// //           <AddIncomeForm onSubmit={addIncome} />
// //           <table className="list-table">
// //             <thead>
// //               <tr>
// //                 <th>Source/Title</th>
// //                 <th>Amount</th>
// //                 <th>Date</th>
// //                 <th>Category</th>
// //                 <th>Action</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {filteredIncome.length === 0 ? (
// //                 <tr><td colSpan="5" className="muted">No income yet</td></tr>
// //               ) : (
// //                 filteredIncome.map((i) => (
// //                   <tr key={i.id || i._id}>
// //                     <td>{i.source || i.title}</td>
// //                     <td>₹{Number(i.amount).toLocaleString()}</td>
// //                     <td>{formatDate(i.date || i.createdAt)}</td>
// //                     <td>{i.category || "-"}</td>
// //                     <td>
// //                       <button className="btn btn-danger" onClick={() => deleteIncome(i.id || i._id)}>
// //                         Delete
// //                       </button>
// //                     </td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </table>
// //         </section>

// //         <section className="card">
// //           <h3>Expense List</h3>
// //           <AddExpenseForm onSubmit={addExpense} />
// //           <table className="list-table">
// //             <thead>
// //               <tr>
// //                 <th>Title</th>
// //                 <th>Amount</th>
// //                 <th>Date</th>
// //                 <th>Category</th>
// //                 <th>Action</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {filteredExpenses.length === 0 ? (
// //                 <tr><td colSpan="5" className="muted">No expenses yet</td></tr>
// //               ) : (
// //                 filteredExpenses.map((e) => (
// //                   <tr key={e.id || e._id}>
// //                     <td>{e.title}</td>
// //                     <td>₹{Number(e.amount).toLocaleString()}</td>
// //                     <td>{formatDate(e.date || e.createdAt)}</td>
// //                     <td>{e.category || "-"}</td>
// //                     <td>
// //                       <button className="btn btn-danger" onClick={() => deleteExpense(e.id || e._id)}>
// //                         Delete
// //                       </button>
// //                     </td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </table>
// //         </section>
// //       </div>
// //     </div>
// //   );
// // }

// // function formatDate(value) {
// //   if (!value) return "-";
// //   const d = new Date(value);
// //   if (isNaN(d)) return String(value);
// //   return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
// // }

// // // Inline forms (simple)
// // function AddIncomeForm({ onSubmit }) {
// //   const [form, setForm] = useState({ source: "", amount: "", date: "", category: "" });
// //   const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (!form.source || !form.amount) return alert("Source and amount are required");
// //     onSubmit({ ...form, amount: Number(form.amount) });
// //     setForm({ source: "", amount: "", date: "", category: "" });
// //   };
// //   return (
// //     <form className="inline-form" onSubmit={handleSubmit}>
// //       <input name="source" placeholder="Source" value={form.source} onChange={handleChange} />
// //       <input name="amount" placeholder="Amount" type="number" value={form.amount} onChange={handleChange} />
// //       <input name="date" type="date" value={form.date} onChange={handleChange} />
// //       <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
// //       <button className="btn btn-primary" type="submit">Add Income</button>
// //     </form>
// //   );
// // }

// // function AddExpenseForm({ onSubmit }) {
// //   const [form, setForm] = useState({ title: "", amount: "", date: "", category: "" });
// //   const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
// //   const handleSubmit = (e) => {
// //     e.preventDefault();
// //     if (!form.title || !form.amount) return alert("Title and amount are required");
// //     onSubmit({ ...form, amount: Number(form.amount) });
// //     setForm({ title: "", amount: "", date: "", category: "" });
// //   };
// //   return (
// //     <form className="inline-form" onSubmit={handleSubmit}>
// //       <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
// //       <input name="amount" placeholder="Amount" type="number" value={form.amount} onChange={handleChange} />
// //       <input name="date" type="date" value={form.date} onChange={handleChange} />
// //       <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
// //       <button className="btn btn-primary" type="submit">Add Expense</button>
// //     </form>
// //   );
// // }


// // src/pages/Dashboard.jsx
// import React, { useEffect, useMemo, useState } from "react";
// import API from "../api/api.js";            // <- path from src/pages to src/api.js
// import "../styles/dashboard.css";            // <- ensure this file exists (see next section)

// export default function Dashboard() {
//   const [income, setIncome] = useState([]);
//   const [expenses, setExpenses] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [errMsg, setErrMsg] = useState("");
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     const fetchAll = async () => {
//       setLoading(true);
//       setErrMsg("");
//       try {
//         const [incRes, expRes] = await Promise.all([
//           API.get("/income"),
//           API.get("/expenses"),
//         ]);

//         // Accept arrays; default gracefully if API returns something else
//         setIncome(Array.isArray(incRes.data) ? incRes.data : []);
//         setExpenses(Array.isArray(expRes.data) ? expRes.data : []);
//       } catch (err) {
//         console.error("Fetch error:", err);
//         setErrMsg(
//           err.response?.status === 404
//             ? "API route not found. Check GET /api/income and /api/expenses."
//             : "Unable to load data. Please try again."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAll();
//   }, []);

//   const totalIncome = useMemo(
//     () => income.reduce((sum, i) => sum + Number(i.amount || 0), 0),
//     [income]
//   );
//   const totalExpenses = useMemo(
//     () => expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0),
//     [expenses]
//   );
//   const balance = useMemo(() => totalIncome - totalExpenses, [totalIncome, totalExpenses]);

//   const filteredIncome = useMemo(() => {
//     const q = search.trim().toLowerCase();
//     if (!q) return income;
//     return income.filter(
//       (i) =>
//         String(i.source || i.title || "").toLowerCase().includes(q) ||
//         String(i.category || "").toLowerCase().includes(q) ||
//         String(i.amount || "").toLowerCase().includes(q)
//     );
//   }, [income, search]);

//   const filteredExpenses = useMemo(() => {
//     const q = search.trim().toLowerCase();
//     if (!q) return expenses;
//     return expenses.filter(
//       (e) =>
//         String(e.title || "").toLowerCase().includes(q) ||
//         String(e.category || "").toLowerCase().includes(q) ||
//         String(e.amount || "").toLowerCase().includes(q)
//     );
//   }, [expenses, search]);

//   const deleteIncome = async (id) => {
//     try {
//       await API.delete(`/income/${id}`);
//       setIncome((prev) => prev.filter((i) => (i.id ?? i._id) !== id));
//     } catch (err) {
//       console.error(err);
//       alert("Failed to delete income");
//     }
//   };

//   const deleteExpense = async (id) => {
//     try {
//       await API.delete(`/expenses/${id}`);
//       setExpenses((prev) => prev.filter((e) => (e.id ?? e._id) !== id));
//     } catch (err) {
//       console.error(err);
//       alert("Failed to delete expense");
//     }
//   };

//   const addIncome = async (payload) => {
//     try {
//       const res = await API.post("/income", payload);
//       const created = res.data ?? payload;
//       setIncome((prev) => [created, ...prev]);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to add income");
//     }
//   };

//   const addExpense = async (payload) => {
//     try {
//       const res = await API.post("/expenses", payload);
//       const created = res.data ?? payload;
//       setExpenses((prev) => [created, ...prev]);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to add expense");
//     }
//   };

//   return (
//     <div className="dash-wrap">
//       <div className="dash-toolbar">
//         <input
//           className="search-input"
//           placeholder="Search..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//         <div className="totals">
//           <span className="balance">Balance: ₹{balance.toLocaleString()}</span>
//           <span className="income">Total Income: ₹{totalIncome.toLocaleString()}</span>
//           <span className="expense">Total Exp: ₹{totalExpenses.toLocaleString()}</span>
//         </div>
//       </div>

//       {loading && <div className="muted">Loading...</div>}
//       {errMsg && <div className="error">{errMsg}</div>}

//       <div className="grid">
//         <section className="card">
//           <h3>Income List</h3>
//           <AddIncomeForm onSubmit={addIncome} />
//           <ListTable
//             rows={filteredIncome}
//             kind="income"
//             deleteRow={(row) => deleteIncome(row.id ?? row._id)}
//           />
//         </section>

//         <section className="card">
//           <h3>Expense List</h3>
//           <AddExpenseForm onSubmit={addExpense} />
//           <ListTable
//             rows={filteredExpenses}
//             kind="expense"
//             deleteRow={(row) => deleteExpense(row.id ?? row._id)}
//           />
//         </section>
//       </div>
//     </div>
//   );
// }

// function formatDate(value) {
//   if (!value) return "-";
//   const d = new Date(value);
//   if (isNaN(d)) return String(value);
//   return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
// }

// function AddIncomeForm({ onSubmit }) {
//   const [form, setForm] = useState({ source: "", amount: "", date: "", category: "" });
//   const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!form.source || !form.amount) return alert("Source and amount are required");
//     onSubmit({ ...form, amount: Number(form.amount) });
//     setForm({ source: "", amount: "", date: "", category: "" });
//   };
//   return (
//     <form className="inline-form" onSubmit={handleSubmit}>
//       <input name="source" placeholder="Source" value={form.source} onChange={handleChange} />
//       <input name="amount" placeholder="Amount" type="number" value={form.amount} onChange={handleChange} />
//       <input name="date" type="date" value={form.date} onChange={handleChange} />
//       <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
//       <button className="btn btn-primary" type="submit">Add Income</button>
//     </form>
//   );
// }

// function AddExpenseForm({ onSubmit }) {
//   const [form, setForm] = useState({ title: "", amount: "", date: "", category: "" });
//   const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!form.title || !form.amount) return alert("Title and amount are required");
//     onSubmit({ ...form, amount: Number(form.amount) });
//     setForm({ title: "", amount: "", date: "", category: "" });
//   };
//   return (
//     <form className="inline-form" onSubmit={handleSubmit}>
//       <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
//       <input name="amount" placeholder="Amount" type="number" value={form.amount} onChange={handleChange} />
//       <input name="date" type="date" value={form.date} onChange={handleChange} />
//       <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
//       <button className="btn btn-primary" type="submit">Add Expense</button>
//     </form>
//   );
// }

// function ListTable({ rows, kind, deleteRow }) {
//   const isIncome = kind === "income";
//   return (
//     <table className="list-table">
//       <thead>
//         <tr>
//           <th>{isIncome ? "Source/Title" : "Title"}</th>
//           <th>Amount</th>
//           <th>Date</th>
//           <th>Category</th>
//           <th>Action</th>
//         </tr>
//       </thead>
//       <tbody>
//         {rows.length === 0 ? (
//           <tr><td colSpan="5" className="muted">No {isIncome ? "income" : "expenses"} yet</td></tr>
//         ) : rows.map((row) => (
//           <tr key={row.id ?? row._id}>
//             <td>{isIncome ? (row.source || row.title) : row.title}</td>
//             <td>₹{Number(row.amount || 0).toLocaleString()}</td>
//             <td>{formatDate(row.date ?? row.createdAt)}</td>
//             <td>{row.category || "-"}</td>
//             <td>
//               <button className="btn btn-danger" onClick={() => deleteRow(row)}>
//                 Delete
//               </button>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );
// }

// src/pages/Dashboard.jsx
import React, { useEffect, useMemo, useState } from "react";
import API from "../api/api.js";          // <- adjust path if your api.js is elsewhere
import "../styles/dashboard.css";          // <- make sure this file exists

const PAGE_SIZE = 5;

export default function Dashboard() {
  // Data
  const [income, setIncome] = useState([]);
  const [expenses, setExpenses] = useState([]);

  // UI State
  const [loading, setLoading] = useState(true);
  const [errMsg, setErrMsg] = useState("");

  // Filters (toolbar)
  const [search, setSearch] = useState("");
  const [titleFilter, setTitleFilter] = useState("");
  const [amountFilter, setAmountFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  // Pagination
  const [incomePage, setIncomePage] = useState(1);
  const [expensePage, setExpensePage] = useState(1);

  // Add form toggles
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [showIncomeForm, setShowIncomeForm] = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      setErrMsg("");
      try {
        const [incRes, expRes] = await Promise.all([
          API.get("/income"),
          API.get("/expenses"),
        ]);
        setIncome(Array.isArray(incRes.data) ? incRes.data : []);
        setExpenses(Array.isArray(expRes.data) ? expRes.data : []);
      } catch (err) {
        console.error(err);
        setErrMsg(
          err.response?.status === 404
            ? "API route not found. Ensure GET /api/income and GET /api/expenses exist."
            : "Unable to load data. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Totals
  const totalIncome = useMemo(
    () => income.reduce((sum, i) => sum + Number(i.amount || 0), 0),
    [income]
  );
  const totalExpenses = useMemo(
    () => expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0),
    [expenses]
  );
  const balance = useMemo(() => totalIncome - totalExpenses, [totalIncome, totalExpenses]);

  // Filtering helpers
  const matchText = (val, q) =>
    String(val || "")
      .toLowerCase()
      .includes(String(q || "").toLowerCase().trim());

  const matchesFilters = (row) => {
    const matchesSearch =
      matchText(row.title || row.source, search) ||
      matchText(row.category, search) ||
      matchText(row.amount, search);

    const matchesTitle = !titleFilter || matchText(row.title || row.source, titleFilter);
    const matchesAmount =
      !amountFilter || Number(row.amount || 0) === Number(amountFilter);
    const matchesCategory = !categoryFilter || matchText(row.category, categoryFilter);

    return matchesSearch && matchesTitle && matchesAmount && matchesCategory;
  };

  const filteredIncome = useMemo(
    () => income.filter(matchesFilters),
    [income, search, titleFilter, amountFilter, categoryFilter]
  );

  const filteredExpenses = useMemo(
    () => expenses.filter(matchesFilters),
    [expenses, search, titleFilter, amountFilter, categoryFilter]
  );

  // Pagination slices
  const pageSlice = (rows, page) => {
    const start = (page - 1) * PAGE_SIZE;
    return rows.slice(start, start + PAGE_SIZE);
  };
  const incPages = Math.max(1, Math.ceil(filteredIncome.length / PAGE_SIZE));
  const expPages = Math.max(1, Math.ceil(filteredExpenses.length / PAGE_SIZE));

  const pagedIncome = pageSlice(filteredIncome, incomePage);
  const pagedExpenses = pageSlice(filteredExpenses, expensePage);

  // CRUD actions
  const deleteIncome = async (id) => {
    try {
      await API.delete(`/income/${id}`);
      setIncome((prev) => prev.filter((i) => (i.id ?? i._id) !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete income");
    }
  };

  const deleteExpense = async (id) => {
    try {
      await API.delete(`/expenses/${id}`);
      setExpenses((prev) => prev.filter((e) => (e.id ?? e._id) !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete expense");
    }
  };

  const addIncome = async (payload) => {
    try {
      const res = await API.post("/income", payload);
      setIncome((prev) => [res.data ?? payload, ...prev]);
      setShowIncomeForm(false);
    } catch (err) {
      console.error(err);
      alert("Failed to add income");
    }
  };

  const addExpense = async (payload) => {
    try {
      const res = await API.post("/expenses", payload);
      setExpenses((prev) => [res.data ?? payload, ...prev]);
      setShowExpenseForm(false);
    } catch (err) {
      console.error(err);
      alert("Failed to add expense");
    }
  };

  // Navbar actions (placeholder)
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div className="app-bg">
      <header className="app-header">
        <h1>Expense Tracker System</h1>
        <nav className="nav">
          <button className="nav-link active">Dashboard</button>
          <button className="nav-link" onClick={() => setShowExpenseForm((v) => !v)}>
            Add Expense
          </button>
          <button className="nav-link" onClick={() => setShowIncomeForm((v) => !v)}>
            Add Income
          </button>
        </nav>
        <button className="btn btn-danger logout" onClick={handleLogout}>Logout</button>
      </header>

      <main className="container">
        {/* KPIs */}
        <div className="kpi-row">
          <KpiCard
            icon="💼"
            label="Balance"
            value={balance}
            valueClass={balance >= 0 ? "pos" : "neg"}
          />
          <KpiCard
            icon="📈"
            label="Total Income"
            value={totalIncome}
            valueClass="pos"
          />
          <KpiCard
            icon="📉"
            label="Total Expense"
            value={totalExpenses}
            valueClass="neg"
          />
        </div>

        {/* Toolbar */}
        <div className="toolbar">
          <input
            className="input"
            placeholder="Search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setIncomePage(1);
              setExpensePage(1);
            }}
          />
          <input
            className="input"
            placeholder="Title"
            value={titleFilter}
            onChange={(e) => {
              setTitleFilter(e.target.value);
              setIncomePage(1);
              setExpensePage(1);
            }}
          />
          <input
            className="input"
            placeholder="Amount"
            type="number"
            value={amountFilter}
            onChange={(e) => {
              setAmountFilter(e.target.value);
              setIncomePage(1);
              setExpensePage(1);
            }}
          />
          <input
            className="input"
            placeholder="Category"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setIncomePage(1);
              setExpensePage(1);
            }}
          />
          <button
            className="btn btn-primary"
            onClick={() => setShowExpenseForm((v) => !v)}
          >
            Add Expense
          </button>
        </div>

        {/* Inline Add Forms (toggle) */}
        {showExpenseForm && (
          <div className="card">
            <h3>Add Expense</h3>
            <AddExpenseForm onSubmit={addExpense} />
          </div>
        )}
        {showIncomeForm && (
          <div className="card">
            <h3>Add Income</h3>
            <AddIncomeForm onSubmit={addIncome} />
          </div>
        )}

        {loading && <div className="muted">Loading...</div>}
        {errMsg && <div className="error">{errMsg}</div>}

        {/* Lists Grid */}
        <div className="grid">
          <section className="card">
            <h3>Income List</h3>
            <ListTable
              rows={pagedIncome}
              kind="income"
              deleteRow={(row) => deleteIncome(row.id ?? row._id)}
            />
            <Pager
              page={incomePage}
              pages={incPages}
              onPageChange={setIncomePage}
            />
          </section>

          <section className="card">
            <h3>Expense List</h3>
            <ListTable
              rows={pagedExpenses}
              kind="expense"
              deleteRow={(row) => deleteExpense(row.id ?? row._id)}
            />
            <Pager
              page={expensePage}
              pages={expPages}
              onPageChange={setExpensePage}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

/* ---------- Subcomponents ---------- */

function KpiCard({ icon, label, value, valueClass }) {
  return (
    <div className="kpi-card">
      <div className="kpi-icon">{icon}</div>
      <div className="kpi-text">
        <div className="kpi-label">{label}</div>
        <div className={`kpi-value ${valueClass}`}>
          {valueClass === "neg" ? "-" : "+"}₹{Number(value || 0).toLocaleString()}
        </div>
      </div>
    </div>
  );
}

function ListTable({ rows, kind, deleteRow }) {
  const isIncome = kind === "income";
  return (
    <table className="list-table">
      <thead>
        <tr>
          <th>{isIncome ? "Title / Source" : "Title"}</th>
          {!isIncome && <th>Category</th>}
          <th>Amount</th>
          <th>Date</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={isIncome ? 4 : 5} className="muted">
              No {isIncome ? "income" : "expenses"} found
            </td>
          </tr>
        ) : (
          rows.map((row) => (
            <tr key={row.id ?? row._id}>
              <td>{row.source || row.title}</td>
              {!isIncome && <td>{row.category || "-"}</td>}
              <td>₹{Number(row.amount || 0).toLocaleString()}</td>
              <td>{formatDate(row.date ?? row.createdAt)}</td>
              <td>
                <button className="btn btn-danger" onClick={() => deleteRow(row)}>
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

function Pager({ page, pages, onPageChange }) {
  if (!pages || pages <= 1) return null;
  const prev = () => onPageChange(Math.max(1, page - 1));
  const next = () => onPageChange(Math.min(pages, page + 1));
  return (
    <div className="pager">
      <button className="pager-btn" onClick={prev} disabled={page === 1}>
        &lt;
      </button>
      <div className="pager-pages">
        {Array.from({ length: pages }).map((_, i) => {
          const p = i + 1;
          const active = p === page;
          return (
            <button
              key={p}
              className={`pager-btn ${active ? "active" : ""}`}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          );
        })}
      </div>
      <button className="pager-btn" onClick={next} disabled={page === pages}>
        &gt;
      </button>
    </div>
  );
}

function AddIncomeForm({ onSubmit }) {
  const [form, setForm] = useState({ source: "", amount: "", date: "", category: "" });
  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.source || !form.amount) return alert("Source and amount are required");
    onSubmit({ ...form, amount: Number(form.amount) });
    setForm({ source: "", amount: "", date: "", category: "" });
  };
  return (
    <form className="inline-form" onSubmit={handleSubmit}>
      <input name="source" placeholder="Title / Source" value={form.source} onChange={handleChange} />
      <input name="amount" placeholder="Amount" type="number" value={form.amount} onChange={handleChange} />
      <input name="date" type="date" value={form.date} onChange={handleChange} />
      <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
      <button className="btn btn-primary" type="submit">Add Income</button>
    </form>
  );
}

function AddExpenseForm({ onSubmit }) {
  const [form, setForm] = useState({ title: "", amount: "", date: "", category: "" });
  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return alert("Title and amount are required");
    onSubmit({ ...form, amount: Number(form.amount) });
    setForm({ title: "", amount: "", date: "", category: "" });
  };
  return (
    <form className="inline-form" onSubmit={handleSubmit}>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
      <input name="amount" placeholder="Amount" type="number" value={form.amount} onChange={handleChange} />
      <input name="date" type="date" value={form.date} onChange={handleChange} />
      <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
      <button className="btn btn-primary" type="submit">Add Expense</button>
    </form>
  );
}

/* ---------- Utils ---------- */

function formatDate(value) {
  if (!value) return "-";
  const d = new Date(value);
  if (isNaN(d)) return String(value);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}


