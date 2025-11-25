import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react"; // 👁 icon

export default function OverviewTab() {
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showBalance, setShowBalance] = useState(false);

  const accountNumber = sessionStorage.getItem("accountNumber");
  const navigate = useNavigate();

  // ✅ Fetch Account Overview
  const fetchOverview = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/accounts/${accountNumber}`);
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();

      // ✅ Accepts either { account: {...} } or {...} directly
      const accountData = data.account || data;
      if (accountData && accountData.accountNumber) {
        setAccount(accountData);
      } else {
        console.warn("⚠️ Invalid account response:", data);
        setAccount(null);
      }
    } catch (err) {
      console.error("❌ Error fetching account overview:", err);
      setAccount(null);
    }
  };

  // ✅ Fetch Recent Transactions
  const fetchRecentTransactions = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/accounts/${accountNumber}/history`);
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const data = await res.json();

      // ✅ Handle both array and object response types
      const txns = Array.isArray(data) ? data : data.transactions || [];
      setTransactions(txns.slice(0, 5));
    } catch (err) {
      console.error("❌ Error fetching recent transactions:", err);
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accountNumber) {
      fetchOverview();
      fetchRecentTransactions();
    }
  }, [accountNumber]);

  return (
    <div className="p-6 space-y-8 text-white">
      <h2 className="text-3xl font-bold">🏦 Account Overview</h2>

      {loading ? (
        <p className="text-gray-400">Loading account info...</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* LEFT: Account Summary */}
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 shadow-md space-y-6">
            <h3 className="text-xl font-semibold border-b border-gray-700 pb-2">
              Account Summary
            </h3>

            {account ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-300">
                <div>
                  <p className="text-xs uppercase mb-1">Account Holder</p>
                  <p className="font-medium text-white">
                    {account.fullName || account.name || "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase mb-1">Email</p>
                  <p className="font-medium text-white">{account.email || "N/A"}</p>
                </div>
                <div>
                  <p className="text-xs uppercase mb-1">Account Number</p>
                  <p className="font-medium text-white">
                    {account.accountNumber || "N/A"}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase mb-1">Account Type</p>
                  <p className="font-medium text-white">
                    {account.accountType || "Savings"}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase mb-1">Account Status</p>
                  <p className="font-medium text-white">
                    {account.status || "Active"}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase mb-1 flex items-center justify-between">
                    Available Balance
                    <button onClick={() => setShowBalance(!showBalance)}>
                      {showBalance ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </p>
                  <p className="text-green-400 font-bold text-xl">
                    {showBalance
                      ? `₹${(account.balance || 0).toLocaleString()}`
                      : "•••••••"}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-gray-400">No account information available.</p>
            )}
          </div>

          {/* RIGHT: Recent Transactions */}
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 shadow-md space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-semibold">Recent Transactions</h3>
              <button
                onClick={() => navigate("/dashboard/statements")}
                className="text-sm bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-md"
              >
                📥 Download Statements
              </button>
            </div>

            {transactions.length === 0 ? (
              <p className="text-gray-400">No recent transactions found.</p>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {transactions.map((txn, index) => (
                  <div
                    key={index}
                    className="bg-gray-800 p-3 rounded-md border border-gray-700 flex justify-between items-center"
                  >
                    <div>
                      <p className="font-semibold text-white">
                        {txn.type === "debit" ? "Sent to" : "Received from"}:{" "}
                        {txn.counterparty || "Unknown"}
                      </p>
                      <p className="text-xs text-gray-400">
                        {txn.remarks || "No remarks"}
                      </p>
                    </div>
                    <div className="text-right">
                      <p
                        className={`font-bold ${
                          txn.type === "debit"
                            ? "text-red-400"
                            : "text-green-400"
                        }`}
                      >
                        {txn.type === "debit" ? "-" : "+"}₹{txn.amount || 0}
                      </p>
                      <p className="text-xs text-gray-500">
                        {txn.date
                          ? new Date(txn.date).toLocaleString()
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
