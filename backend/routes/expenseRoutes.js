// const express = require("express");
// const {
//   getExpenses,
//   addExpense,
//   updateExpense,
// } = require("../controllers/expenseController");
// const { protect } = require("../middleware/authMiddleware");

// const router = express.Router();

// // Get all expenses / create new expense
// router.route("/").get(protect, getExpenses).post(protect, addExpense);

// // Get expense by ID / update expense / delete expense
// router
//   .route("/:id")
//   .get(protect, getExpenseById)
//   .put(protect, updateExpense)
//   .delete(protect, deleteExpense);

// module.exports = router;
const express = require("express");
const {
  getExpenses,
  addExpense,
  updateExpense,
} = require("../controllers/expenseController");
const { protect } = require("../middleware/authMiddleware");
 
const router = express.Router();
 
router.route("/")
  .get(protect, getExpenses)
  .post(protect, addExpense);
 
router.route("/:id")
  .put(protect, updateExpense);
 
module.exports = router;