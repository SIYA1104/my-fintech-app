const express = require('express');
const {
  getAccountByNumber,
  transferFunds,
  getTransactionHistory,
  updateProfile,
  downloadStatements
} = require('../controllers/account.controller');

const router = express.Router();

router.get('/:accountNumber', getAccountByNumber);
router.get('/:accountNumber/history', getTransactionHistory);
router.post('/transfer', transferFunds);
router.put('/:accountNumber/update-profile', updateProfile);
router.get('/:accountNumber/statements/:format', downloadStatements);

module.exports = router;
