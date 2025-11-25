const Otp = require('../models/otp');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');

const generateCode = () => Math.floor(100000 + Math.random() * 900000).toString();

const sendOtpCode = async (req, res, internalEmail = null) => {
  let email = internalEmail || req.body?.email;

  // If email not provided, try accountNumber
  if (!email && req.body?.accountNumber) {
    try {
      const user = await User.findOne({ accountNumber: req.body.accountNumber });
      if (!user) return res.status(404).json({ message: 'User not found' });
      email = user.email;
    } catch (err) {
      console.error("Error fetching user for OTP:", err);
      return res.status(500).json({ message: 'Server error while retrieving user' });
    }
  }

  if (!email) return res.status(400).json({ message: 'Email is required for sending OTP' });

  try {
    // Remove old OTPs
    await Otp.deleteMany({ email });

    const code = generateCode();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    // Save new OTP
    await Otp.create({ email, code, expiresAt, attempts: 0, status: 'pending' });

    // Send OTP via email if not internal
    if (!internalEmail) {
      const emailSent = await sendEmail(email, 'Your Verification Code', `Your 6-digit OTP is: ${code}`);
      if (!emailSent) {
        return res.status(500).json({ message: 'Failed to send OTP' });
      }
      return res.status(200).json({ message: 'OTP sent to email', email });
    } else {
      // For internal use, just send silently
      await sendEmail(email, 'Your Verification Code', `Your 6-digit OTP is: ${code}`);
    }
  } catch (err) {
    console.error('OTP send error:', err);
    if (!internalEmail) {
      return res.status(500).json({ message: 'Failed to send OTP' });
    }
  }
};

const verifyOtpCode = async (req, res) => {
  const { email, code } = req.body;

  if (!email || !code) {
    return res.status(400).json({ message: 'Email and code are required' });
  }

  try {
    const otpEntry = await Otp.findOne({ email });

    if (!otpEntry) return res.status(404).json({ message: 'No OTP found' });
    if (otpEntry.status === 'blocked') return res.status(403).json({ message: 'Account temporarily blocked' });
    if (otpEntry.expiresAt < new Date()) return res.status(410).json({ message: 'OTP expired' });

    if (otpEntry.code !== code) {
      otpEntry.attempts += 1;
      if (otpEntry.attempts >= 10) otpEntry.status = 'blocked';
      await otpEntry.save();

      const msg = otpEntry.status === 'blocked'
        ? 'Too many failed attempts. Account blocked.'
        : `Incorrect code. ${10 - otpEntry.attempts} attempts left.`;

      return res.status(401).json({ message: msg });
    }

    otpEntry.status = 'verified';
    await otpEntry.save();

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    return res.status(200).json({
      message: 'Verification successful',
      accountNumber: user.accountNumber
    });

  } catch (err) {
    console.error('OTP verification error:', err);
    return res.status(500).json({ message: 'OTP verification failed' });
  }
};

module.exports = { sendOtpCode, verifyOtpCode };
