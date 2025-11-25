const axios = require("axios");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { sendOtpCode } = require("./otp.controller");

// ==========================
// 🔐 LOGIN HANDLER
// ==========================
const login = async (req, res) => {
  const { accountNumber, password, captchaToken } = req.body;

  // 🧠 Step 1: Validate or Skip reCAPTCHA
  if (process.env.NODE_ENV !== "production") {
    console.log("🧩 Skipping reCAPTCHA validation in development");
  } else {
    try {
      if (!captchaToken) {
        return res.status(400).json({ message: "Missing reCAPTCHA token" });
      }

      const response = await axios.post(
        "https://www.google.com/recaptcha/api/siteverify",
        new URLSearchParams({
          secret: process.env.RECAPTCHA_SECRET,
          response: captchaToken,
        })
      );

      if (!response.data.success) {
        console.error("⚠️ reCAPTCHA failed:", response.data);
        return res.status(403).json({ message: "reCAPTCHA verification failed" });
      }
    } catch (err) {
      console.error("❌ reCAPTCHA verification error:", err.message);
      return res.status(500).json({ message: "Failed to verify reCAPTCHA" });
    }
  }

  // 🧠 Step 2: Validate account credentials
  try {
    const user = await User.findOne({ accountNumber });
    if (!user) return res.status(404).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid password" });

    // 🧠 Step 3: Send OTP via email
    await sendOtpCode(req, res, user.email);

    console.log(`✅ OTP sent to: ${user.email}`);
    return res.status(200).json({
      message: "OTP sent to registered email",
      email: user.email,
    });
  } catch (err) {
    console.error("❌ Login error:", err);
    return res.status(500).json({ message: "Server error during login" });
  }
};

// ==========================
// 🧾 SIGNUP HANDLER
// ==========================
const signup = async (req, res) => {
  const { accountNumber, fullName, email, password, bankingPassword, captchaToken } = req.body;

  // 🧠 Step 1: Validate or Skip reCAPTCHA
  if (process.env.NODE_ENV !== "production") {
    console.log("🧩 Skipping reCAPTCHA validation in development");
  } else {
    try {
      if (!captchaToken) {
        return res.status(400).json({ message: "Missing reCAPTCHA token" });
      }

      const response = await axios.post(
        "https://www.google.com/recaptcha/api/siteverify",
        new URLSearchParams({
          secret: process.env.RECAPTCHA_SECRET,
          response: captchaToken,
        })
      );

      if (!response.data.success) {
        return res.status(403).json({ message: "reCAPTCHA verification failed" });
      }
    } catch (err) {
      console.error("❌ reCAPTCHA verification error:", err.message);
      return res.status(500).json({ message: "Failed to verify reCAPTCHA" });
    }
  }

  // 🧠 Step 2: Check if account already exists
  try {
    const existing = await User.findOne({ accountNumber });
    if (existing) return res.status(400).json({ message: "Account already exists" });

    // 🧠 Step 3: Hash passwords
    const hashedLogin = await bcrypt.hash(password, 10);
    const hashedBanking = await bcrypt.hash(bankingPassword, 10);

    // 🧠 Step 4: Save new user
    const user = new User({
      accountNumber,
      fullName,
      email,
      password: hashedLogin,
      bankingPassword: hashedBanking,
    });

    await user.save();
    console.log("✅ New user registered:", user.accountNumber);

    return res.status(201).json({ message: "Signup successful" });
  } catch (err) {
    console.error("❌ Signup error:", err);
    return res.status(500).json({ message: "Server error during signup" });
  }
};

module.exports = { login, signup };
