const asyncHandler = require("express-async-handler");
const Income = require("../models/incomeModel");
const userwModel = require("../model/user_model");
// @desc    Ajouter un revenu
// @route   POST /api/incomes
// @access  Private
const addIncome = async (req, res) => {
  try {
    const { montant, source, dateReception, recurrent, frequence } = req.body;

    // Validation métier
    if (!montant) {
      return res.status(400) .json(
        { message: "Veuillez saisir un montant avant de continuer" });
    }

    if (montant <= 0) {
      return res.status(400).json({ message: "Le montant doit être positif" });
    }

    const income = await Income.create({
      user: req.user._id,
      montant,
      source,
      dateReception,
      recurrent,
      frequence,
    });

    res.status(201).json(income);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de l'ajout du revenu",
      error: error.message,
    });
  }
};

// @desc    Récupérer les revenus de l'utilisateur
// @route   GET /api/incomes
// @access  Private
const getIncomes = async (req, res) => {
  try {
    const incomes = await Income.find({ user: req.user._id }).sort({
      dateReception: -1,
    });

    res.json(incomes);
  } catch (error) {
    res.status(500).json({
      message: "Erreur lors de la récupération des revenus",
    });
  }
};

module.exports = {
  addIncome,
  getIncomes,
};
