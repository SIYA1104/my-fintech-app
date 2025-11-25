// src/components/dashboard/Sidebar.jsx
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

const links = [
  { to: "/dashboard/overview", label: "Overview" },
  { to: "/dashboard/payments", label: "Payments" },
  { to: "/dashboard/history", label: "History" },
  { to: "/dashboard/statements", label: "Statements" },
  { to: "/dashboard/services", label: "Services" },
  { to: "/dashboard/security", label: "Security" },
  { to: "/dashboard/profile", label: "Profile" },
];

export default function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      sessionStorage.clear(); // ✅ clear session data
      navigate("/login"); // redirect to login page
    }
  };

  return (
    <aside className="w-64 bg-gray-900 border-r border-gray-800 min-h-screen px-6 py-8 flex flex-col justify-between">
      {/* TOP SECTION */}
      <div>
        <h2 className="text-2xl font-bold mb-8 text-white text-center">
          Dashboard
        </h2>

        <nav className="space-y-3">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `block w-full px-4 py-2 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* BOTTOM SECTION: LOGOUT */}
      <div className="border-t border-gray-700 mt-6 pt-4">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 w-full px-4 py-2 text-sm rounded-lg text-red-400 hover:bg-gray-800 transition"
        >
          <LogOut size={16} /> Logout
        </button>
      </div>
    </aside>
  );
}
