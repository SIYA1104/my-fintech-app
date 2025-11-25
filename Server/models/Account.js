const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  accountType: { type: String, default: 'Savings' },
  balance: { type: Number, default: 0 },
  status: { type: String, default: 'Active' },
  currency: { type: String, default: 'INR' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Account', accountSchema);
