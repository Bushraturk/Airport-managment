import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);

  // Logout handler
  const handleLogout = () => {
    logout();
    navigate("/login");
    setOpenMenu(false); // Close mobile menu after logout
  };

  return (
    <nav className="bg-[#0f172a] text-white shadow-lg border-b border-gray-800 sticky top-0 z-50">
      {/* Container */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl sm:text-3xl font-bold tracking-wide flex items-center gap-2 hover:text-blue-400 transition-all duration-300"
          onClick={() => setOpenMenu(false)}
        >
          ✈️ <span>Airport<span className="text-blue-500">Mgmt</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium text-lg text-white">
          {user && (
            <>
              <Link to="/dashboard" className="hover:text-blue-400 transition">Dashboard</Link>
              <Link to="/users/new" className="hover:text-blue-400 transition">UserForm</Link>
              <Link to="/users" className="hover:text-blue-400 transition">Users</Link>
              <Link to="/tickets" className="hover:text-blue-400 transition">Tickets</Link>
              <Link to="/booking" className="hover:text-blue-400 transition">Booking</Link>
              <Link to="/flights" className="hover:text-blue-400 transition">Flights</Link>
            </>
          )}

          {user ? (
            <button
              onClick={handleLogout}
              className="bg-blue-600 px-4 py-2 rounded-full hover:bg-blue-700 transition"
            >
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-400 transition">Login</Link>
              <Link to="/register" className="bg-blue-600 px-4 py-2 rounded-full hover:bg-blue-700 transition">Register</Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none p-4 rounded-md"
          onClick={() => setOpenMenu(!openMenu)}
        >Menu
          {openMenu ? (
            <svg className="w-7 h-7" fill="none" stroke="White"
              viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"
                d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-7 h-7" fill="none" stroke="white"
              viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"
                d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          )}
        </button>


      </div>

      {/* Mobile Menu */}
      {openMenu && (
        <div className="md:hidden bg-[#1e297g] border-t border-gray-900 py-4 space-y-2 px-4 animate-fadeIn">
          {user ? (
            <>
              <Link to="/dashboard" className="block py-2 text-gray-300 hover:text-blue-400 transition" onClick={() => setOpenMenu(false)}>Dashboard</Link>
              <Link to="/users/new" className="block py-2 text-gray-300 hover:text-blue-400 transition" onClick={() => setOpenMenu(false)}>addUser</Link>

              <Link to="/users" className="block py-2 text-gray-300 hover:text-blue-400 transition" onClick={() => setOpenMenu(false)}>Users</Link>
              <Link to="/tickets/new" className="block py-2 text-gray-300 hover:text-blue-400 transition" onClick={() => setOpenMenu(false)}>Tickets book</Link>

              <Link to="/tickets" className="block py-2 text-gray-300 hover:text-blue-400 transition" onClick={() => setOpenMenu(false)}>Tickets</Link>
              <Link to="/booking" className="block py-2 text-gray-300 hover:text-blue-400 transition" onClick={() => setOpenMenu(false)}>Booking</Link>
              <Link to="/flights" className="block py-2 text-gray-300 hover:text-blue-400 transition" onClick={() => setOpenMenu(false)}>Flights</Link>
              <button onClick={handleLogout} className="w-full text-left py-2 text-red-400 hover:text-red-500 transition">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="block py-2 text-gray-300 hover:text-blue-400 transition" onClick={() => setOpenMenu(false)}>Login</Link>
              <Link to="/register" className="block py-2 text-blue-400 hover:text-blue-500 transition" onClick={() => setOpenMenu(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;