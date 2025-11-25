const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
  email: { type: String, required: true },
  code: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  attempts: { type: Number, default: 0 },
  status: { type: String, enum: ['pending', 'verified', 'blocked'], default: 'pending' }
});

module.exports = mongoose.model('Otp', otpSchema);
