const mongoose = require("mongoose");

const usershema = new mongoose.Schema(
  {
    nom: {
      type: String,
      require: [true, "veuillez ajouter votre nom"],
    },
    prenom: {
      type: String,
      require: [true, "veuillez ajouter votre prenom"],
    },
    numero_telephone: {
      type: Number,
      require: [true, "veuillez ajouter votre numero de télephone"],
    },
    email: {
      type: String,
      require: [true, "veuillez ajouter votre email"],
      unique: [true, "Email address already taken  "],
    },
    mot_de_passe: {
      type: String,
      require: [true, "veuillez ajouter votre mot de passe  "],
      
    },
  },
  
  {
    timestamps: true,
  }
);
module.exports = mongoose.model("user", usershema, "user");
