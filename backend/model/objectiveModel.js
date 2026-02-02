// model/objectiveModel.js
const mongoose = require("mongoose");

const objectiveSchema = new mongoose.Schema({
    userwModel: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "", 
        required: true,
    },
    titre: {
        type: String,
        required: [true, "Veuillez donner un titre à votre objectif."],
    },
    montant_cible: {
        type: Number,
        required: [true, "Veuillez spécifier le montant que vous cibler à atteindre ."],
        min: [1000, "Le montant minimum pour un objectif est de 1000 FCFA."], 
    },
     date_de_debut: {
        type: Date,
        required: [true, "Veuillez spécifier la date limite à laquelle vous voulez commencer cette aventure d'épargne."],
    },
    date_limite: {
        type: Date,
        required: [true, "Veuillez spécifier la date limite à laquelle vous voulez atteindre votre objectif objectif."],
    },
    montant_actuel: {
        type: Number,
        default: 0,
    },
    categorie: {
        type: String,
        enum: ['Loisir', 'Études', 'Famille', 'Matériel', 'business/Projet', 'santé','logement','urgence','Autre'],
        default: 'Projet',
    },
    frequence_epargne: {
        type: String,
        enum: ['Journalière', 'Hebdomadaire', 'Mensuelle'],
        default: 'Mensuelle',
    },
    
    status: {
        type: String,
        enum: ['actif', 'terminé', 'archivé'],
        default: 'actif',
    }
}, { timestamps: true });

module.exports = mongoose.model("Objective", objectiveSchema, "objective");