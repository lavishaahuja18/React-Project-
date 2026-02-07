import { useState } from "react";
import API from "../api/api";
import "../styles/expense.css"; // create a new stylesheet for expense page

export default function AddExpense() {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    description: "",
    date: "",
  });

  const addExpense = async () => {
    try {
      await API.post("/expenses", form);
      alert("Expense added successfully!");
      setForm({ amount: "", category: "", description: "", date: "" }); // reset form
    } catch (error) {
      alert("Failed to add expense. Please try again.");
    }
  };

  return (
    <div className="expense-container">
      <div className="expense-box">
        <h2>Add Expense</h2>

        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="text"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <button onClick={addExpense}>Save Expense</button>
      </div>
    </div>
  );
}
