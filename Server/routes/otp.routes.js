const express = require('express');
const { sendOtpCode, verifyOtpCode } = require('../controllers/otp.controller');

const router = express.Router();

// POST /api/otp/send-code
router.post('/send-code', sendOtpCode);

// POST /api/otp/verify-code
router.post('/verify-code', verifyOtpCode);

module.exports = router;
