import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars } from 'react-icons/fa';

const Header = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b shadow">
      {/* Mobile View */}
      <div className="block px-4 space-y-2 md:hidden">
        {/* Top Row */}
        <div className="flex items-center justify-between mt-4">
          {/* Left: Logo */}
          <h1 className="text-2xl font-bold text-blue-800">Forehead</h1>

          {/* Right: Icons + Profile */}
          <div className="flex items-center gap-2 -mt-2">
            <span className="h-6 px-2 text-xs font-semibold bg-yellow-100 rounded">1 Cr.</span>
            <div className="flex items-center justify-center w-8 h-6 text-sm bg-gray-200 rounded">💳</div>
            <div className="flex items-center justify-center w-8 h-6 text-sm bg-gray-200 rounded">🔔</div>
            <div className="flex items-center justify-center w-8 h-8 ml-4 -mb-5 text-sm bg-gray-300 rounded-full">👤</div>
            <button
              className="ml-2 -mb-5 text-gray-600 rounded hover:bg-gray-200"
              onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
            >
              <FaBars className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex justify-end mr-20">
          <input
            type="text"
            placeholder="Location... search."
            className="px-3 py-1 -mt-2 text-xs border rounded-md w-36 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="flex flex-col items-end w-full mt-2 space-y-2">
            <Link to="/" className="block w-full px-4 py-2 text-sm font-semibold text-right text-gray-700 hover:bg-gray-100">Home</Link>
            <Link to="/services" className="block w-full px-4 py-2 text-sm font-semibold text-right text-gray-700 hover:bg-gray-100">Services</Link>
            <Link to="/about-us" className="block w-full px-4 py-2 text-sm font-semibold text-right text-gray-700 hover:bg-gray-100">About Us</Link>
            <Link to="/contact" className="block w-full px-4 py-2 text-sm font-semibold text-right text-gray-700 hover:bg-gray-100">Contact</Link>
          </div>
        )}
      </div>

      {/* Desktop View */}
<div className="flex-col items-center justify-between hidden px-4 py-2 mx-auto max-w-7xl md:flex md:flex-row">
  {/* Top Row */}
  <div className="flex items-center justify-between w-full mb-2 md:mb-0">
    {/* Left: Logo */}
    <h1 className="text-2xl font-bold text-blue-800">Forehead</h1>

    {/* Center: Search */}
    <div className="flex-1 hidden mx-4 md:block">
      <input
        type="text"
        placeholder="Location... search."
        className="w-full px-4 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
      />
    </div>

    {/* Right: Icons + Profile */}
    <div className="flex items-center gap-3">
      <span className="px-2 py-1 text-xs font-semibold bg-yellow-100 rounded">1 Cr.</span>
      <div className="flex items-center justify-center w-8 h-8 text-sm bg-gray-200 rounded">💳</div>
      <div className="flex items-center justify-center w-8 h-8 text-sm bg-gray-200 rounded">🔔</div>

      {/* Hamburger (hidden on desktop) */}
      <button
        className="p-2 ml-2 text-gray-600 rounded md:hidden hover:bg-gray-200"
        onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
      >
        <FaBars className="w-5 h-5" />
      </button>
    </div>
  </div>

  {/* Desktop Nav */}
   <nav className="hidden w-full -mb-2 space-x-6 text-lg font-bold text-gray-700 md:flex md:justify-end md:text-base">
    <Link to="/" className="hover:text-blue-600">Home</Link>
    <Link to="/services" className="hover:text-blue-600">Services</Link>
    <Link to="/about-us" className="hover:text-blue-600">About Us</Link>
    <Link to="/contact" className="hover:text-blue-600">Contact</Link>

    {/* Move profile icon here */}
    <div className="flex items-center justify-center -mt-2 text-sm bg-gray-300 rounded-full w-9 h-9">👤</div>
  </nav>
</div>

    </header>
  );
};

export default Header;
