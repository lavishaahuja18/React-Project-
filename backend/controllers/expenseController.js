const Expense = require("../models/Expense");

// Get all expenses (already provided)
exports.getExpenses = async (req, res) => {
  const query =
    req.user.role === "admin" && req.query.user
      ? { user: req.query.user }
      : { user: req.user._id };
  const expenses = await Expense.find(query);
  res.json(expenses);
};

// Get a single expense by ID
exports.getExpenseById = async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  if (!expense) {
    return res.status(404).json({ message: "Expense not found" });
  }
  // Optionally, check if the user has permission to view this expense
  if (req.user.role !== "admin" && expense.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: "Not authorized" });
  }
  res.json(expense);
};

// Create a new expense
exports.addExpense = async (req, res) => {
  const expense = await Expense.create({
    ...req.body,
    user: req.user._id
  });
  res.status(201).json(expense);
};

// Update an existing expense
exports.updateExpense = async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  if (!expense) {
    return res.status(404).json({ message: "Expense not found" });
  }

  // Validate user permission
  if (req.user.role !== "admin" && expense.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: "Not authorized" });
  }

  const updatedExpense = await Expense.findByIdAndUpdate(
    req.params.id,
    { ...req.body },
    { new: true }
  );
  res.json(updatedExpense);
};

// Delete an expense
exports.deleteExpense = async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  if (!expense) {
    return res.status(404).json({ message: "Expense not found" });
  }

  // Validate user permission
  if (req.user.role !== "admin" && expense.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: "Not authorized" });
  }

  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Expense deleted" });
};

// const Expense = require("../models/Expense");
 
// exports.getExpenses = async (req, res) => {
//   try {
//     const expenses = await Expense.find({ user: req.user._id });
//     res.status(200).json(expenses);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to fetch expenses" });
//   }
// };
 
// exports.addExpense = async (req, res) => {
//   try {
//     const { title, amount, category } = req.body;
 
//     if (!title || !amount || !category) {
//       return res.status(400).json({ message: "All fields are required" });
//     }
 
//     const expense = await Expense.create({
//       title,
//       amount,
//       category,
//       user: req.user._id,
//     });
 
//     res.status(201).json(expense);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to add expense" });
//   }
// };
 
// exports.updateExpense = async (req, res) => {
//   try {
//     const expense = await Expense.findOne({
//       _id: req.params.id,
//       user: req.user._id,
//     });
 
//     if (!expense) {
//       return res.status(404).json({ message: "Expense not found" });
//     }
 
//     expense.title = req.body.title || expense.title;
//     expense.amount = req.body.amount || expense.amount;
//     expense.category = req.body.category || expense.category;
 
//     const updatedExpense = await expense.save();
//     res.status(200).json(updatedExpense);
//   } catch (error) {
//     res.status(500).json({ message: "Failed to update expense" });
//   }
// };
 