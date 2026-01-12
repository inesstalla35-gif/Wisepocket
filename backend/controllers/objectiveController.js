
const asyncHandler = require("express-async-handler");
const Objective = require("../model/objectiveModel");
const userwModel = require("../model/user_model"); 

const createObjective = asyncHandler(async (req, res) => {
    const userId = req.userId; 
    const { titre, montant_cible,date_de_debut, date_limite, categorie, frequence_epargne } = req.body;

    if (!titre || !montant_cible || !date_de_debut || !date_limite) {
        return res.status(400).json({ message: "Le titre, le montant cible , la date prevu pour le commencement et date limite sont requis." });
    }

    
    const activeObjectivesCount = await Objective.countDocuments({ user: userId, status: 'actif' });
    if (activeObjectivesCount >= 5) {
        return res.status(403).json({ message: "Vous avez atteint la limite de 5 objectifs actifs ." });
    }
    
    const newObjective = await Objective.create({
        user: userId,
        titre,
        montant_cible,
        date_de_debut,
        date_limite,
        categorie,
        frequence_epargne
    });

    res.status(201).json({
        message: "Objectif créé avec succès.",
        objective: newObjective,
    });
});

// @desc Récupérer tous les objectifs de l'utilisateur
// @route GET /api/objectives
// @access Private (via authMiddleware)
const getObjectives = asyncHandler(async (req, res) => {
    const userId = req.userId;

    const objectives = await Objective.find({ user: userId }).sort({ date_limite: 1 });

    res.status(200).json({
        objectives,
    });
});



module.exports = { createObjective, getObjectives };