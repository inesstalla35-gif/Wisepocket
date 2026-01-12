const express = require("express");
const router = express.Router();
const {
  addIncome,
  getIncomes,
} = require("../controllers/incomeController");
const { protect } = require("../middleware/authMiddleware");

router.route("/")
  .post(protect, addIncome)
  .get(protect, getIncomes);

module.exports = router;
