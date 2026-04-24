"use client";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
          Welcome to Laptop Store
        </h1>
        <p className="text-gray-600 mb-10">
          Best quality laptops at affordable prices.
        </p>

        <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden inline-block">
          <img
            src="MacBook Pro 16.jpeg"
            alt="MacBook Pro"
            className="w-full h-80 object-contain bg-white p-6"
          />
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-slate-900">MacBook Pro 16"</h2>
            <p className="text-sm text-gray-500 my-2">M2 Pro • 16GB • 1TB</p>
            <div className="flex items-center justify-between mt-4">
              <span className="text-lg font-bold text-slate-800">PKR 480,000</span>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default HomePage;
