// src/pages/dashboard/Services.jsx
import React from 'react';

export default function ServicesTab() {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-white">Banking Services</h2>
      <p className="text-gray-300">
        This section will include additional services like:
      </p>
      <ul className="list-disc pl-6 text-gray-400 space-y-2">
        <li>Apply for Debit / Credit Cards</li>
        <li>Request Cheque Book</li>
        <li>Loan Applications (Coming Soon)</li>
        <li>Manage Automatic Payments</li>
      </ul>
      <div className="mt-4 text-sm text-gray-500">
        🚧 This section is under development.
      </div>
    </div>
  );
}
