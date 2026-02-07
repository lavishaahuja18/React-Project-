const mongoose = require("mongoose");
 
const expenseSchema = mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  amount: Number,
  category: {
    type: String,
    enum: [
      "Food",
      "Housing",
      "Transport",
      "Entertainment",
      "Health",
      "Education",
      "Other"
    ]
  },
  date: { type: Date, default: Date.now }
});
 
module.exports = mongoose.model("Expense", expenseSchema);
 