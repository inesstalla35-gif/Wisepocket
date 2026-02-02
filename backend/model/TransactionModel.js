const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true
  },
  type: {
    type: String,
    enum: ['income', 'expense'], 
    required: true
  },
  amount: {
    type: Number,
    required: [true, "Le montant est obligatoire"],
    min: [0, "Le montant doit être positif"]
  },
  category: {
    type: String,
    required: [true, "La catégorie/source est obligatoire"]
  },
  date: {
    type: Date,
    default: Date.now
  },
  description: {
    type: String,
    trim: true
  },
  isRecurring: {
    type: Boolean,
    default: false
  },
  period: {
    type: String,
    enum: ['none', 'monthly', 'weekly'],
    default: 'none'
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);