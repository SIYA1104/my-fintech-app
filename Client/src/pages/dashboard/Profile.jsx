// src/pages/dashboard/Profile.jsx
import React, { useEffect, useState } from 'react';

export default function Profile() {
  const [accountNumber, setAccountNumber] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedAccount = sessionStorage.getItem('accountNumber');
    if (storedAccount) {
      setAccountNumber(storedAccount);
      fetch(`http://localhost:8000/api/accounts/${storedAccount}`)
        .then(res => res.json())
        .then(data => {
          if (data.account) {
            setFullName(data.account.name || '');
            setEmail(data.account.email || '');
          }
        })
        .catch((err) => {
          console.error('Error fetching profile:', err);
          setMessage('Error loading profile information.');
        });
    }
  }, []);

  const handleUpdate = async () => {
    setLoading(true);
    setMessage('');

    try {
      const res = await fetch(`http://localhost:8000/api/accounts/${accountNumber}/update-profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, oldPassword, newPassword })
      });

      let data;
      try {
        data = await res.json();
      } catch {
        setMessage('Unexpected server response');
        return;
      }

      if (res.ok) {
        setMessage('✅ Profile updated successfully');
        setOldPassword('');
        setNewPassword('');
      } else {
        setMessage(`❌ ${data.message || 'Update failed'}`);
      }
    } catch (err) {
      console.error(err);
      setMessage('❌ Server error during update');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-md">
        <h2 className="text-2xl font-bold text-white mb-6 border-b border-gray-700 pb-2">👤 Account Profile</h2>

        <div className="space-y-4 text-sm text-gray-300">
          <div>
            <label className="block mb-1 text-xs uppercase text-gray-400">Account Number</label>
            <input
              type="text"
              value={accountNumber}
              disabled
              className="w-full p-2 bg-gray-700 text-white rounded-md border border-gray-600 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block mb-1 text-xs uppercase text-gray-400">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full p-2 bg-gray-800 text-white rounded-md border border-gray-700"
            />
          </div>

          <div>
            <label className="block mb-1 text-xs uppercase text-gray-400">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 bg-gray-800 text-white rounded-md border border-gray-700"
            />
          </div>

          <hr className="border-gray-700 my-4" />

          <div>
            <label className="block mb-1 text-xs uppercase text-gray-400">Old Password</label>
            <input
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="Enter current password"
              className="w-full p-2 bg-gray-800 text-white rounded-md border border-gray-700"
            />
          </div>

          <div>
            <label className="block mb-1 text-xs uppercase text-gray-400">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full p-2 bg-gray-800 text-white rounded-md border border-gray-700"
            />
          </div>

          <div className="pt-4">
            <button
              onClick={handleUpdate}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-md transition"
            >
              {loading ? 'Updating...' : 'Update Profile'}
            </button>
          </div>

          {message && (
            <div className="mt-4 text-sm font-medium text-yellow-400">
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
