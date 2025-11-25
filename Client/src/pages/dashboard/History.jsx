import React, { useEffect, useState } from 'react';

export default function HistoryTab() {
  const [transactions, setTransactions] = useState([]); // Always start as array
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    amountRange: '',
    counterparty: '',
    dateRange: ''
  });

  const accountNumber = sessionStorage.getItem('accountNumber');

  // ✅ Unified Fetch Function
  const fetchHistory = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      // ✅ Apply filters safely
      if (filters.amountRange) {
        const [minAmount, maxAmount] = filters.amountRange.split('-');
        if (minAmount) params.append('minAmount', minAmount);
        if (maxAmount) params.append('maxAmount', maxAmount);
      }

      if (filters.dateRange) {
        const [fromDate, toDate] = filters.dateRange.split(' to ');
        if (fromDate) params.append('fromDate', fromDate);
        if (toDate) params.append('toDate', toDate);
      }

      if (filters.counterparty.trim()) {
        params.append('counterparty', filters.counterparty.trim());
      }

      const res = await fetch(
        `http://localhost:8000/api/accounts/${accountNumber}/history?${params.toString()}`
      );

      if (!res.ok) {
        console.warn(`⚠️ Server returned ${res.status}`);
        setTransactions([]); // fallback
        return;
      }

      const data = await res.json();

      // ✅ Safely handle any structure
      const txns = Array.isArray(data)
        ? data
        : data.transactions || data.history || [];

      if (!txns.length) console.warn('⚠️ No transactions found:', data);

      setTransactions(txns);
    } catch (err) {
      console.error('❌ Error loading transaction history:', err);
      setTransactions([]); // fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (accountNumber) fetchHistory();
    else console.warn('⚠️ No accountNumber found in sessionStorage');
  }, [accountNumber]);

  return (
    <div className="space-y-8 px-4 sm:px-6 md:px-10 lg:px-16 py-6 text-white">
      <h2 className="text-2xl font-bold border-b border-gray-700 pb-2">
        📊 Transaction History
      </h2>

      {/* 🔍 Filters Section */}
      <div className="bg-gray-900 p-6 rounded-xl shadow-md space-y-4">
        <h3 className="text-lg font-semibold mb-2">🔍 Filter Transactions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={filters.amountRange}
            onChange={(e) =>
              setFilters({ ...filters, amountRange: e.target.value })
            }
            className="p-2 bg-gray-800 text-white rounded-md border border-gray-700"
          >
            <option value="">Amount Range</option>
            <option value="0-500">₹0 - ₹500</option>
            <option value="501-2000">₹501 - ₹2000</option>
            <option value="2001-5000">₹2001 - ₹5000</option>
            <option value="5001-10000">₹5001 - ₹10000</option>
          </select>

          <select
            value={filters.dateRange}
            onChange={(e) =>
              setFilters({ ...filters, dateRange: e.target.value })
            }
            className="p-2 bg-gray-800 text-white rounded-md border border-gray-700"
          >
            <option value="">Date Range</option>
            <option value="2024-01-01 to 2024-12-31">Year 2024</option>
            <option value="2025-01-01 to 2025-03-31">Q1 2025</option>
            <option value="2025-04-01 to 2025-06-30">Q2 2025</option>
            <option value="2025-07-01 to 2025-07-31">July 2025</option>
          </select>

          <input
            type="text"
            placeholder="Counterparty Account No."
            value={filters.counterparty}
            onChange={(e) =>
              setFilters({ ...filters, counterparty: e.target.value })
            }
            className="p-2 bg-gray-800 text-white rounded-md border border-gray-700"
          />
        </div>

        <div className="flex flex-wrap gap-4 mt-4">
          <button
            onClick={fetchHistory}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md font-medium"
          >
            Apply Filters
          </button>
          <button
            onClick={() => {
              setFilters({
                amountRange: '',
                counterparty: '',
                dateRange: ''
              });
              fetchHistory();
            }}
            className="bg-gray-600 hover:bg-gray-500 px-4 py-2 rounded-md font-medium"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* 🧾 Transaction List */}
      <div className="mt-6">
        {loading ? (
          <p className="text-gray-400">Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p className="text-gray-400">No transactions to display.</p>
        ) : (
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {transactions.map((txn, i) => (
              <div
                key={i}
                className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">
                    {txn.type === 'debit' ? 'Sent to' : 'Received from'}:{' '}
                    {txn.counterparty || 'Unknown'}
                  </p>
                  <p className="text-sm text-gray-400">
                    {txn.remarks || 'No remarks'}
                  </p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-lg font-bold ${
                      txn.type === 'debit' ? 'text-red-400' : 'text-green-400'
                    }`}
                  >
                    {txn.type === 'debit' ? '-' : '+'}₹{txn.amount || 0}
                  </p>
                  <p className="text-xs text-gray-500">
                    {txn.date ? new Date(txn.date).toLocaleString() : 'N/A'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
