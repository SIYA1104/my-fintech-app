// otpTestServer.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// --- Dummy in-memory DB for testing ---
let otpDB = [];
let usersDB = [
  { email: 'test@gmail.com', accountNumber: 'ACC123' }
];

// --- Helper function ---
const generateCode = () => Math.floor(100000 + Math.random() * 900000).toString();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// --- Test route to verify JSON parsing ---
app.post('/test', (req, res) => {
  console.log('Received body:', req.body);
  res.json({ success: true, body: req.body });
});

// --- Send OTP ---
app.post('/api/otp/send-code', (req, res) => {
  let email = req.body?.email;
  const accountNumber = req.body?.accountNumber;

  if (!email && accountNumber) {
    const user = usersDB.find(u => u.accountNumber === accountNumber);
    if (!user) return res.status(404).json({ message: 'User not found' });
    email = user.email;
  }

  if (!email) return res.status(400).json({ message: 'Email is required' });

  // Remove previous OTP for this email
  otpDB = otpDB.filter(o => o.email !== email);

  const code = generateCode();
  const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min

  otpDB.push({ email, code, expiresAt, attempts: 0, status: 'pending' });

  console.log(`Generated OTP for ${email}: ${code}`); // Terminal log

  // Return OTP in response for testing (skip sending email)
  res.status(200).json({ message: 'OTP generated', code, email });
});

// --- Verify OTP ---
app.post('/api/otp/verify-code', (req, res) => {
  const { email, code } = req.body;
  if (!email || !code) return res.status(400).json({ message: 'Email and code are required' });

  const otpEntry = otpDB.find(o => o.email === email);
  if (!otpEntry) return res.status(404).json({ message: 'No OTP found' });
  if (otpEntry.status === 'blocked') return res.status(403).json({ message: 'Account blocked' });
  if (otpEntry.expiresAt < new Date()) return res.status(410).json({ message: 'OTP expired' });

  if (otpEntry.code !== code) {
    otpEntry.attempts += 1;
    if (otpEntry.attempts >= 10) otpEntry.status = 'blocked';
    const msg = otpEntry.status === 'blocked'
      ? 'Too many failed attempts. Account blocked.'
      : `Incorrect code. ${10 - otpEntry.attempts} attempts left.`;
    return res.status(401).json({ message: msg });
  }

  otpEntry.status = 'verified';
  const user = usersDB.find(u => u.email === email);
  if (!user) return res.status(404).json({ message: 'User not found' });

  res.status(200).json({
    message: 'Verification successful',
    accountNumber: user.accountNumber
  });
});

// --- Start server ---
const PORT = 8000;
app.listen(PORT, () => console.log(`🚀 OTP Test Server running on port ${PORT}`));
