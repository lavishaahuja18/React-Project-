import React, { useState } from "react";
import "../styles/admin.css";

export default function AdminDashboard() {
  // Static data
  const users = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com" },
    { id: 2, name: "Bob Smith", email: "bob@example.com" },
    { id: 3, name: "Charlie Brown", email: "charlie@example.com" },
  ];

  const expenses = [
    { id: 1, userId: 1, title: "Groceries", amount: 1200, category: "Food" },
    { id: 2, userId: 2, title: "Taxi", amount: 300, category: "Transport" },
  ];

  const income = [
    { id: 1, userId: 1, source: "Salary", amount: 50000 },
    { id: 2, userId: 3, source: "Freelance", amount: 8000 },
  ];

  const [selectedUser, setSelectedUser] = useState(null);

  const viewUserData = (userId) => {
    setSelectedUser(userId);
  };

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      <div className="user-list">
        <h3>Users</h3>
        {users.map((u) => (
          <div key={u.id} className="user-card">
            <div>
              <strong>{u.name}</strong> <br />
              <span>{u.email}</span>
            </div>
            <button onClick={() => viewUserData(u.id)}>View</button>
          </div>
        ))}
      </div>

      {selectedUser && (
        <div className="user-data">
          <h3>Expenses</h3>
          <ul>
            {expenses
              .filter((exp) => exp.userId === selectedUser)
              .map((exp) => (
                <li key={exp.id}>
                  {exp.title} - ₹{exp.amount} ({exp.category})
                </li>
              ))}
          </ul>

          <h3>Income</h3>
          <ul>
            {income
              .filter((inc) => inc.userId === selectedUser)
              .map((inc) => (
                <li key={inc.id}>
                  {inc.source} - ₹{inc.amount}
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}
