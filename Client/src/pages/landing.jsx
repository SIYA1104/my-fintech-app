// Landing.jsx
import React from 'react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navigation Bar */}
      <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center rounded-b-xl shadow-md">
        <div className="text-2xl font-semibold">FirstChoice Bank</div>
        <ul className="hidden md:flex gap-6 text-sm font-medium">
          <li className="hover:text-blue-400 cursor-pointer">Home</li>
          <li className="hover:text-blue-400 cursor-pointer">Transfer</li>
          <li className="hover:text-blue-400 cursor-pointer">Statements</li>
        </ul>
        <button
          className="bg-white text-black px-4 py-2 rounded-lg hover:bg-gray-200 text-sm cursor-pointer"
          onClick={() => (window.location.href = '/login')}
        >
          Sign In
        </button>
      </nav>

      {/* Hero Section */}
      <section className="text-center px-6 py-16">
        <h1 className="text-5xl font-extrabold mb-4">Welcome to FirstChoice Bank</h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto">
          Trusted by thousands for secure banking, seamless transactions, and round-the-clock support. Experience a smarter way to manage your finances.
        </p>
      </section>

      {/* Feature Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 mb-16">
        {[
          {
            title: "Digital Savings",
            desc: "Open and manage savings accounts with real-time insights and high-interest rates."
          },
          {
            title: "Instant Transfers",
            desc: "Send and receive money instantly with zero delays across India."
          },
          {
            title: "Fixed Deposits",
            desc: "Secure your future with customizable fixed deposit plans."
          },
          {
            title: "Smart Dashboard",
            desc: "Track balances, transactions, and account activities with an intuitive UI."
          },
          {
            title: "24/7 Customer Support",
            desc: "Our dedicated support team is here for you any time, any day."
          },
          {
            title: "Secure Authentication",
            desc: "Multi-layered security to keep your financial data protected."
          }
        ].map((item, i) => (
          <div
            key={i}
            className="bg-gray-800 p-6 rounded-xl border border-gray-700 hover:scale-105 transition"
          >
            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-gray-400">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Testimonials */}
      <section className="text-center mb-20 px-6">
        <h2 className="text-2xl font-bold mb-6">Trusted by Account Holders Nationwide</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: "Riya Sharma",
              quote: "Using FirstChoice Bank has made managing my finances effortless. I especially love the smart dashboard."
            },
            {
              name: "Aditya Verma",
              quote: "I was able to open a fixed deposit in minutes. Smooth process, great support team!"
            },
            {
              name: "Sneha Patil",
              quote: "Their instant transfer system is lightning fast. Very reliable during emergencies."
            }
          ].map((user, i) => (
            <div
              key={i}
              className="bg-gray-800 p-6 rounded-lg text-sm text-gray-200 italic"
            >
              “{user.quote}”
              <div className="mt-2 text-blue-400 font-semibold">– {user.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="text-center py-12 bg-gray-950 rounded-t-xl">
        <h2 className="text-3xl font-semibold mb-4">
          Ready to Transform Your Digital Banking Experience?
        </h2>
        <button
          className="bg-blue-600 hover:bg-blue-700 px-6 py-3 text-lg rounded-lg"
          onClick={() => (window.location.href = '/login')}
        >
          Get Started
        </button>
      </section>
    </div>
  );
}
