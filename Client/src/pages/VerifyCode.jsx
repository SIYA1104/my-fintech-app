// src/pages/VerifyCode.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function VerifyCode() {
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const emailFromState = location.state?.email;

  useEffect(() => {
    if (emailFromState) {
      sessionStorage.setItem('email', emailFromState);
    }
  }, [emailFromState]);

  const handleVerify = async () => {
    const email = emailFromState || sessionStorage.getItem('email');

    if (!email) {
      setMessage('Email not found. Please log in again.');
      return;
    }

    if (code.trim().length !== 6) {
      setMessage('Please enter a valid 6-digit code.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/api/otp/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code })
      });

      const data = await res.json();
      console.log("🔁 OTP Verify Response:", data);

      if (res.ok) {
        sessionStorage.setItem('isVerified', 'true');
        sessionStorage.setItem('accountNumber', data.accountNumber); // ✅ Now available
        navigate('/dashboard');
      } else {
        setMessage(data.message || 'Verification failed');
      }
    } catch (err) {
      console.error("❌ Server error:", err);
      setMessage('Server error. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="bg-gray-900 p-8 rounded-xl max-w-md w-full shadow-md">
        <h2 className="text-xl font-semibold mb-6 text-center">Email Verification</h2>
        <p className="text-sm text-gray-300 mb-4 text-center">
          A 6-digit code has been sent to your registered email address.
        </p>

        <input
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Enter 6-digit code"
          maxLength={6}
          className="w-full p-3 text-lg bg-gray-800 text-white rounded-md border border-gray-700 mb-4 text-center tracking-widest"
        />

        <button
          onClick={handleVerify}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-md font-medium disabled:opacity-50"
        >
          {loading ? 'Verifying...' : 'Verify Code'}
        </button>

        {message && (
          <p className="mt-4 text-center text-sm text-yellow-400">{message}</p>
        )}
      </div>
    </div>
  );
}
