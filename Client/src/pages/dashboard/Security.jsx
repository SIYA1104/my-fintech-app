// src/pages/dashboard/Security.jsx
import React from 'react';

export default function SecurityTab() {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold text-white">Security Settings</h2>
      <p className="text-gray-300">
        Manage your authentication and security preferences here:
      </p>
      <ul className="list-disc pl-6 text-gray-400 space-y-2">
        <li>Change Account Password</li>
        <li>Update Banking PIN</li>
        <li>Enable/Disable Two-Factor Authentication</li>
        <li>Login History</li>
      </ul>
      <div className="mt-4 text-sm text-gray-500">
        🔐 This section is under development.
      </div>
    </div>
  );
}
