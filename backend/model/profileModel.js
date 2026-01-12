const mongoose = require("mongoose");

const revenuSchema = new mongoose.Schema({
  key: String,
  label: String,
  montant: Number,
  frequency: String,
  notes: String,
});

const prioriteSchema = new mongoose.Schema({
  key: String,
  label: String,
  montant: Number,
});

const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      unique: true,
    },
    date_naissance: Date,
    profession: String,

    revenus: [revenuSchema],   
    priorites: [prioriteSchema], 
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
