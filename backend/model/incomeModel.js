const mongoose = require("mongoose");

const incomeSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    montant: {
      type: Number,
      required: [true, "Le montant est obligatoire"],
      min: [0, "Le montant doit être positif"],
    },

    source: {
      type: String,
      required: true,
      enum: ["salaire", "vente", "transfert", "autre"],
    },

    dateReception: {
      type: Date,
      required: true,
    },

    recurrent: {
      type: Boolean,
      default: false,
    },

    frequence: {
      type: String,
      enum: ["mensuel", "hebdomadaire", "annuel"],
      required: function () {
        return this.recurrent === true;
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Income", incomeSchema);
