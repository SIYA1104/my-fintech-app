// src/pages/dashboard/Statements.jsx
import React, { useEffect, useState } from 'react';
import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';

export default function StatementsTab() {
  const [transactions, setTransactions] = useState([]);
  const accountNumber = sessionStorage.getItem('accountNumber');

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await fetch(`http://localhost:8000/api/accounts/${accountNumber}/history`);
        const data = await res.json();
        if (res.ok) setTransactions(data.transactions);
        else console.error('Failed to load transactions');
      } catch (err) {
        console.error('Error fetching transactions:', err);
      }
    };

    if (accountNumber) fetchTransactions();
  }, [accountNumber]);

  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(transactions, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'statements.json';
    a.click();
  };

  const downloadCSV = () => {
    const ws = XLSX.utils.json_to_sheet(transactions);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Statements');
    XLSX.writeFile(wb, 'statements.csv');
  };

  const downloadExcel = () => {
    const ws = XLSX.utils.json_to_sheet(transactions);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Statements');
    XLSX.writeFile(wb, 'statements.xlsx');
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(14);
    doc.text('Transaction Statements', 10, 10);

    let y = 20;
    transactions.forEach((txn, i) => {
      const entry = `${i + 1}. [${txn.type.toUpperCase()}] ₹${txn.amount} with ${txn.counterparty} on ${new Date(txn.date).toLocaleString()} - ${txn.remarks || 'No remarks'}`;
      doc.text(entry, 10, y);
      y += 10;
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });

    doc.save('statements.pdf');
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-tr from-black via-gray-900 to-black text-white">
      <div className="bg-gray-900 p-6 rounded-xl shadow-xl max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center border-b border-gray-700 pb-4">
          📁 Download Your Transaction Statements
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <button onClick={downloadPDF} className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white shadow">
            Download PDF
          </button>
          <button onClick={downloadCSV} className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-white shadow">
            Download CSV
          </button>
          <button onClick={downloadExcel} className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded text-white shadow">
            Download Excel
          </button>
          <button onClick={downloadJSON} className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded text-white shadow">
            Download JSON
          </button>
        </div>
      </div>
    </div>
  );
}
