const User = require('../models/User');
const Account = require('../models/Account');
const Transaction = require('../models/Transaction');
const bcrypt = require('bcryptjs');

// ✅ Fetch account details directly from DB
const getAccountByNumber = async (req, res) => {
  const { accountNumber } = req.params;

  try {
    const user = await User.findOne({ accountNumber }).select('-password -bankingPassword');
    if (!user) return res.status(404).json({ message: 'User not found' });

    const account = await Account.findOne({ userId: user._id });
    if (!account) return res.status(404).json({ message: 'Account not found' });

    const accountData = {
      accountNumber: user.accountNumber,
      fullName: user.fullName,
      email: user.email,
      balance: account.balance,
      accountType: account.accountType,
      status: account.status,
      currency: account.currency
    };

    res.status(200).json({ account: accountData });
  } catch (err) {
    console.error('❌ Error fetching account:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Fetch real transaction history from DB
const getTransactionHistory = async (req, res) => {
  const { accountNumber } = req.params;
  try {
    const transactions = await Transaction.find({
      $or: [{ sender: accountNumber }, { receiver: accountNumber }]
    }).sort({ date: -1 });

    const formattedTxns = transactions.map(txn => ({
      type: txn.sender === accountNumber ? 'debit' : 'credit',
      counterparty: txn.sender === accountNumber ? txn.receiver : txn.sender,
      amount: txn.amount,
      remarks: txn.remarks,
      date: txn.date
    }));

    res.status(200).json({ transactions: formattedTxns });
  } catch (err) {
    console.error('❌ Error fetching transactions:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Real fund transfer logic using MongoDB data
const transferFunds = async (req, res) => {
  const { senderAccount, receiverAccount, amount, remarks, bankingPassword } = req.body;

  try {
    const senderUser = await User.findOne({ accountNumber: senderAccount });
    const receiverUser = await User.findOne({ accountNumber: receiverAccount });
    if (!senderUser || !receiverUser)
      return res.status(404).json({ message: 'Sender or receiver not found' });

    // Verify banking password
    const validPin = await bcrypt.compare(bankingPassword, senderUser.bankingPassword);
    if (!validPin) return res.status(401).json({ message: 'Invalid banking password' });

    const senderAcc = await Account.findOne({ userId: senderUser._id });
    const receiverAcc = await Account.findOne({ userId: receiverUser._id });

    if (!senderAcc || !receiverAcc)
      return res.status(404).json({ message: 'Account records missing' });

    if (senderAcc.balance < amount)
      return res.status(400).json({ message: 'Insufficient balance' });

    // ✅ Update balances
    senderAcc.balance -= amount;
    receiverAcc.balance += amount;
    await senderAcc.save();
    await receiverAcc.save();

    // ✅ Record transactions
    await Transaction.create({
      sender: senderAccount,
      receiver: receiverAccount,
      amount,
      remarks,
      type: 'debit'
    });

    await Transaction.create({
      sender: senderAccount,
      receiver: receiverAccount,
      amount,
      remarks,
      type: 'credit'
    });

    res.status(200).json({
      message: 'Transfer successful',
      senderBalance: senderAcc.balance
    });
  } catch (err) {
    console.error('❌ Transfer failed:', err);
    res.status(500).json({ message: 'Server error during transfer' });
  }
};

// ✅ Update profile
const updateProfile = async (req, res) => {
  const { accountNumber } = req.params;
  const { fullName, email } = req.body;
  try {
    const updated = await User.findOneAndUpdate(
      { accountNumber },
      { fullName, email },
      { new: true }
    ).select('-password -bankingPassword');
    if (!updated) return res.status(404).json({ message: 'User not found' });
    res.status(200).json({ account: updated });
  } catch (err) {
    console.error('❌ Profile update failed:', err);
    res.status(500).json({ message: 'Server error updating profile' });
  }
};

// ✅ Statement download (future feature)
const downloadStatements = async (req, res) => {
  res.status(200).json({ message: 'Statement generated successfully (mock)' });
};

module.exports = {
  getAccountByNumber,
  getTransactionHistory,
  transferFunds,
  updateProfile,
  downloadStatements
};
