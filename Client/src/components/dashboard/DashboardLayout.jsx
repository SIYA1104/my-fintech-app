// src/components/dashboard/DashboardLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-black text-white">
      {/* Sidebar on the left */}
      <Sidebar />

      {/* Main content on the right */}
      <main className="flex-1 p-6 overflow-y-auto bg-gray-950">
        <Outlet /> {/* This renders the nested dashboard routes */}
      </main>
    </div>
  );
}
