import { useState } from "react";
import API from "../api/api";
import "../styles/income.css"; // create a new stylesheet for income page

export default function AddIncome() {
  const [form, setForm] = useState({
    title:"Income",
    amount: "",
    category: "",
    description: "",
    date: "",
  });

  // const addIncome = async () => {
  //   try {
  //     await API.post("/income", form);
  //     alert("Income added successfully!");
  //     setForm({ amount: "", category: "", description: "", date: "" }); // reset form
  //   } catch (error) {
  //     alert("Failed to add income. Please try again.");
  //   }
  // };
  const addIncome = async () => {
  try {
    const payload = {
      amount: Number(form.amount),             // ensure number
      source: form.category,                   // map category -> source
      note: form.description || "",            // map description -> note
      date: form.date ? new Date(form.date) : null, // optional: convert to Date
    };

    await API.post("/income", payload);
    alert("Income added successfully!");

    // reset form
    setForm({
      title: "Income",
      amount: "",
      category: "",
      description: "",
      date: "",
    });
  } catch (error) {
    const msg =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      "Failed to add income. Please try again.";
    alert(msg);
    console.error("Add income error:", error?.response?.data || error);
  }
};

  return (
    <div className="income-container">
      <div className="income-box">
        <h2>Add Income</h2>

        <input
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        {/* <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        /> */}

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Source</option>
          <option value="Salary">Salary</option>
          <option value="Business">Business</option>
          <option value="Investments">Investments</option>
          <option value="Freelance">Freelance</option>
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

        <button onClick={addIncome}>Save Income</button>
      </div>
    </div>
  );
}
