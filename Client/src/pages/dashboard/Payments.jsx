import React, { useState, useEffect } from 'react';

export default function PaymentsTab() {
  const [receiverAccount, setReceiverAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [remarks, setRemarks] = useState('');
  const [bankingPassword, setBankingPassword] = useState('');
  const [senderAccountNumber, setSenderAccountNumber] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedAccount = sessionStorage.getItem('accountNumber');
    if (!storedAccount) {
      alert('⚠️ Sender account not found. Please log in again.');
      return;
    }
    setSenderAccountNumber(storedAccount);
  }, []);

  const handlePayment = async () => {
    if (!receiverAccount || !amount || !bankingPassword) {
      return alert('❗ Please fill in all required fields.');
    }

    if (receiverAccount === senderAccountNumber) {
      return alert("⚠️ You can't send money to your own account.");
    }

    if (!window.confirm(`Are you sure you want to send ₹${amount} to ${receiverAccount}?`)) return;

    try {
      setLoading(true);

      const res = await fetch('http://localhost:8000/api/accounts/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderAccount: senderAccountNumber,
          receiverAccount,
          amount: parseFloat(amount),
          remarks,
          bankingPassword
        })
      });

      const data = await res.json();

      if (res.ok) {
        alert(`✅ Payment of ₹${amount} sent successfully to ${receiverAccount}`);
        setReceiverAccount('');
        setAmount('');
        setRemarks('');
        setBankingPassword('');
      } else {
        alert(`❌ ${data.message || 'Transaction failed'}`);
        console.warn('Server response:', data);
      }
    } catch (err) {
      console.error('💥 Payment error:', err);
      alert('Something went wrong while processing the payment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Make a Payment</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-1 text-sm text-gray-300">Receiver Account Number</label>
          <input
            type="text"
            value={receiverAccount}
            onChange={(e) => setReceiverAccount(e.target.value)}
            className="w-full p-2 bg-gray-800 text-white rounded-md border border-gray-700"
            placeholder="Enter 10-digit account number"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm text-gray-300">Amount (₹)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-2 bg-gray-800 text-white rounded-md border border-gray-700"
            placeholder="Enter amount"
          />
        </div>
      </div>

      <div>
        <label className="block mb-1 text-sm text-gray-300">Remarks (Optional)</label>
        <input
          type="text"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
          className="w-full p-2 bg-gray-800 text-white rounded-md border border-gray-700"
          placeholder="Optional message"
        />
      </div>

      <div>
        <label className="block mb-1 text-sm text-gray-300">Banking Password</label>
        <input
          type="password"
          value={bankingPassword}
          onChange={(e) => setBankingPassword(e.target.value)}
          className="w-full p-2 bg-gray-800 text-white rounded-md border border-gray-700"
          placeholder="Enter your secure banking PIN"
        />
      </div>

      <button
        onClick={handlePayment}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-lg"
      >
        {loading ? 'Processing...' : 'Send Payment'}
      </button>
    </div>
  );
}
