const Transaction = require('../model/TransactionModel');

// Ajouter un REVENU
 
exports.addIncome = async (req, res) => {
  try {
    const { amount, category, date, description, isRecurring, period } =
      req.body;

    if (!amount)
      return res
        .status(400)
        .json({ message: "Veuillez saisir un montant" });
const userId = req.user._id;
    const income = await Transaction.create({
      user: userId,
      type: "income",
      amount,
      category,
      date,
      description,
      isRecurring,
      period,
    });

    res.status(201).json({
      message: "Revenu ajouté avec succès",
      income,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

// Ajouter une DÉPENSE
 exports.addExpense = async (req, res) => {
  try {
    const { amount, category, date, description } = req.body;

    if (!amount)
      return res.status(400).json({ message: "Veuillez saisir un montant" });

    if (!category)
      return res.status(400).json({ message: "Veuillez saisir une catégorie" });

    const userId = req.user._id; // <-- ajouté ici !

    const expense = await Transaction.create({
      user: userId,
      type: "expense",
      amount,
      category,
      date,
      description,
    });

    res.status(201).json({
      message: "Dépense ajoutée avec succès",
      expense,
    });
  } catch (error) {
    console.error(error); // toujours utile pour debug
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// Modifier un income ou expense
exports.updateByType = async (req, res) => {
  try {
    const { type, id } = req.params;
    if (!["income", "expense"].includes(type)) return res.status(400).json({ message: "Type invalide" });

    const transaction = await Transaction.findOneAndUpdate(
      { _id: id, user: req.user._id, type },
      req.body,
      { new: true }
    );

    if (!transaction) return res.status(404).json({ message: `${type === "income" ? "Revenu" : "Dépense"} introuvable` });

    res.json({
      message: `${type === "income" ? "Revenu" : "Dépense"} modifié(e) avec succès`,
      transaction
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// Supprimer un income ou expense unique
exports.deleteByType = async (req, res) => {
  try {
    const { type, id } = req.params;
    if (!["income", "expense"].includes(type)) return res.status(400).json({ message: "Type invalide" });

    const transaction = await Transaction.findOneAndDelete({
      _id: id,
      user: req.user._id,
      type
    });

    if (!transaction) return res.status(404).json({ message: `${type === "income" ? "Revenu" : "Dépense"} introuvable` });

    res.json({ message: `${type === "income" ? "Revenu" : "Dépense"} supprimé(e) avec succès` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};

// Supprimer plusieurs incomes ou expenses
exports.deleteManyByType = async (req, res) => {
  try {
    const { type } = req.params;
    const { ids } = req.body;

    if (!["income", "expense"].includes(type)) return res.status(400).json({ message: "Type invalide" });
    if (!ids || !Array.isArray(ids) || ids.length === 0) return res.status(400).json({ message: "Veuillez fournir un tableau d'IDs" });

    const result = await Transaction.deleteMany({
      _id: { $in: ids },
      user: req.user._id,
      type
    });

    res.json({
      message: `${result.deletedCount} ${type === "income" ? "revenu(s)" : "dépense(s)"} supprimé(s) avec succès`
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};