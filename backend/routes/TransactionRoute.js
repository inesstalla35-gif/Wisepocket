const express = require("express");
const router = express.Router();
const transactionController = require("../controllers/TransactionController");
const protect = require("../middleware/authMiddleware");

// --------------------
// Ajouter
// --------------------
router.post("/income", protect, transactionController.addIncome);
router.post("/expense", protect, transactionController.addExpense);

// --------------------
// Modifier un income ou expense
// --------------------
router.put("/:type/:id", protect, transactionController.updateByType);

// --------------------
// Supprimer un income ou expense unique
// --------------------
router.delete("/:type/:id", protect, transactionController.deleteByType);

// --------------------
// Supprimer plusieurs incomes ou expenses
// Body JSON : { "ids": ["id1", "id2", "id3"] }
// --------------------
router.delete("/:type", protect, transactionController.deleteManyByType);

module.exports = router;
