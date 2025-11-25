// src/App.jsx
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Landing from './pages/landing';
import Login from './pages/login';
import VerifyCode from './pages/VerifyCode';

import DashboardLayout from './components/dashboard/DashboardLayout';
import OverviewTab from './pages/dashboard/Overview';
import PaymentsTab from './pages/dashboard/Payments';
import HistoryTab from './pages/dashboard/History';
import ProfileTab from './pages/dashboard/Profile';
import StatementsTab from './pages/dashboard/Statements';
import ServicesTab from './pages/dashboard/Services';
import SecurityTab from './pages/dashboard/Security';

function DashboardGuard() {
  const isVerified = sessionStorage.getItem('isVerified') === 'true';
  return isVerified ? <DashboardLayout /> : <Navigate to="/verify-otp" replace />;
}

export default function App() {
  return (
    <Routes>
      {/* 🌐 Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/verify-otp" element={<VerifyCode />} />

      {/* 🔐 Protected Dashboard */}
      <Route path="/dashboard" element={<DashboardGuard />}>
        <Route index element={<OverviewTab />} />
        <Route path="overview" element={<OverviewTab />} />
        <Route path="payments" element={<PaymentsTab />} />
        <Route path="history" element={<HistoryTab />} />
        <Route path="statements" element={<StatementsTab />} />
        <Route path="profile" element={<ProfileTab />} />
        <Route path="services" element={<ServicesTab />} />
        <Route path="security" element={<SecurityTab />} />
      </Route>

      <Route path="/summary" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
