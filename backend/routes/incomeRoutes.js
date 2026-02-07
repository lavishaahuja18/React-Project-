const express = require("express");
const { getIncome, addIncome } = require("../controllers/incomeController");
const { protect } = require("../middleware/authMiddleware");
 
const router = express.Router();
router.route("/").get(protect, getIncome).post(protect, addIncome);
 
module.exports = router;

// const express = require("express");
// const router = express.Router();
 
// const {
//   getIncome,
//   addIncome,
//   deleteIncome
// } = require("../controllers/incomeController");
 
// const { protect } = require("../middleware/authMiddleware");
 
// // GET income + ADD income
// router.route("/")
//   .get(protect, getIncome)
//   .post(protect, addIncome);
 
// // DELETE income
// router.delete("/:id", protect, deleteIncome);
 
// module.exports = router;
 