const Income = require("../models/Income");
const mongoose = require("mongoose");

exports.getIncome = async (req, res) => {
  const query =
    req.user.role === "admin" && req.query.user
      ? { user: req.query.user }
      : { user: req.user._id };
 
  const income = await Income.find(query);
  res.json(income);
};
 
exports.addIncome = async (req, res, next) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // Accept current frontend field names
    const { amount, source, category, note, description, date } = req.body;

    const finalAmount = amount ?? req.body?.amount; // amount already mapped by Step 1
    const finalSource = source ?? category;         // accept either
    const finalNote = note ?? description ?? "";

    if (finalAmount == null || finalAmount === "") {
      return res.status(400).json({ message: "Amount is required" });
    }
    if (!finalSource || String(finalSource).trim() === "") {
      return res.status(400).json({ message: "Source is required" });
    }

    const income = await Income.create({
      user: req.user._id,
      amount: Number(finalAmount),
      source: String(finalSource),
      note: String(finalNote),
      date: date ? new Date(date) : new Date(),
    });

    return res.status(201).json(income);
  } catch (err) {
    if (err.name === "ValidationError") {
      const first = Object.values(err.errors)[0];
      return res.status(400).json({ message: first?.message || "Invalid data" });
    }
    return next(err);
  }
};
// exports.deleteIncome = async (req, res) => {
//   try {
//     const { id: incomeId } = req.params;

//     // Validate ObjectId early to avoid CastError
//     if (!mongoose.Types.ObjectId.isValid(incomeId)) {
//       return res.status(400).json({ message: "Invalid income ID" });
//     }

//     // Find the record by ID only
//     const income = await Income.findById(incomeId);
//     if (!income) {
//       return res.status(404).json({ message: "Income not found" });
//     }

//     // Authorize: admin can delete any; non-admin must own the record
//     const isAdmin = req.user?.role === "admin";
//     if (!isAdmin) {
//       const incomeUserId = income.user?.toString?.() ?? income.user;
//       const requesterId = req.user?._id?.toString?.() ?? req.user?._id;

//       if (!requesterId || incomeUserId !== requesterId) {
//         return res.status(403).json({ message: "Not authorized to delete this income" });
//       }
//     }

//     await income.deleteOne();
//     return res.json({ message: "Income deleted successfully" });

//   } catch (error) {
//     console.error("deleteIncome error:", {
//       name: error?.name,
//       message: error?.message,
//       stack: error?.stack,
//     });
//     return res.status(500).json({ message: "Server error" });
//   }
// };
