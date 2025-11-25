import React, { useState, useEffect, useRef } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [accountNumber, setAccountNumber] = useState('');
  const [password, setPassword] = useState('');
  const [captchaToken, setCaptchaToken] = useState(null);
  const [captchaExpireTime, setCaptchaExpireTime] = useState(null);
  const recaptchaRef = useRef();
  const navigate = useNavigate();

  const handleRecaptcha = (token) => {
    setCaptchaToken(token);
    setCaptchaExpireTime(Date.now() + 10 * 60 * 1000); // 10 minutes
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (captchaExpireTime && Date.now() > captchaExpireTime) {
        setCaptchaToken(null);
        setCaptchaExpireTime(null);
        if (recaptchaRef.current) recaptchaRef.current.reset();
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [captchaExpireTime]);

  const handleLogin = async () => {
    if (!captchaToken) return alert('Please verify reCAPTCHA.');

    try {
      const res = await fetch('http://localhost:8000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountNumber, password, captchaToken })
      });

      const data = await res.json();
      if (res.ok) {
        alert('OTP sent to email. Redirecting...');
        sessionStorage.setItem('email', data.email); // ✅ Store email
        sessionStorage.setItem('accountNumber', accountNumber); // ✅ Store account number
        navigate('/verify-otp', { state: { email: data.email, accountNumber } }); // ✅ Pass state
      } else {
        alert(data.message || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      alert('Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-6">
      <div className="bg-gray-900 p-8 rounded-xl max-w-md w-full shadow-md">
        <h2 className="text-2xl font-semibold mb-6 text-center">Login to Your Account</h2>

        <label className="block mb-2">Account Number</label>
        <input
          type="text"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          placeholder="10-digit Account Number"
          className="w-full p-2 mb-4 bg-gray-800 text-white rounded-md border border-gray-700"
        />

        <label className="block mb-2">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter Password"
          className="w-full p-2 mb-4 bg-gray-800 text-white rounded-md border border-gray-700"
        />

        <div className="mb-4">
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey="6LcdKn4rAAAAAOatzeU8qwprtvR3ZhgTACZ30c0Z"
            onChange={handleRecaptcha}
            theme="dark"
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-md font-medium"
        >
          Login
        </button>
      </div>
    </div>
  );
}
