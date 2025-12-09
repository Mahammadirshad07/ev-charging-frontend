import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBolt, FaBars, FaTimes, FaUser, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  
  const isLoggedIn = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-xl sticky top-0 z-50 border-b-2 border-green-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-br from-green-400 to-green-600 p-2.5 rounded-lg shadow-lg group-hover:shadow-green-500/50 transition-all">
              <FaBolt className="text-white text-2xl" />
            </div>
            <div>
              <span className="text-white text-2xl font-bold block">EV Recharge</span>
              <span className="text-green-400 text-xs font-semibold">Your Charging Partner</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link to="/" className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all font-medium">
              Home
            </Link>
            
            {isLoggedIn && userRole === 'user' && (
              <>
                <Link to="/search-bunks" className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all font-medium">
                  Find Stations
                </Link>
                <Link to="/user-dashboard" className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all font-medium">
                  My Bookings
                </Link>
              </>
            )}

            {isLoggedIn && userRole === 'admin' && (
              <>
                <Link to="/admin-dashboard" className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all font-medium">
                  Dashboard
                </Link>
                <Link to="/create-bunk" className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all font-medium">
                  Add Station
                </Link>
                <Link to="/manage-bunks" className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all font-medium">
                  Manage
                </Link>
              </>
            )}

            {!isLoggedIn ? (
              <>
                <Link to="/login" className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-2 rounded-lg transition-all font-medium">
                  Login
                </Link>
                <Link to="/register" className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2.5 rounded-lg hover:from-green-600 hover:to-green-700 transition-all font-semibold shadow-lg hover:shadow-green-500/50">
                  Get Started
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-3 ml-4">
                <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-lg">
                  <FaUser className="text-green-400" />
                  <span className="text-white text-sm font-medium">
                    {userRole === 'admin' ? 'Admin' : 'User'}
                  </span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all font-medium"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-300 hover:text-green-400 p-2">
              {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-700 mt-2 pt-4">
            <div className="flex flex-col space-y-2">
              <Link 
                to="/" 
                className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-3 rounded-lg transition-all"
                onClick={toggleMenu}
              >
                Home
              </Link>

              {isLoggedIn && userRole === 'user' && (
                <>
                  <Link 
                    to="/search-bunks" 
                    className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-3 rounded-lg transition-all"
                    onClick={toggleMenu}
                  >
                    Find Stations
                  </Link>
                  <Link 
                    to="/user-dashboard" 
                    className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-3 rounded-lg transition-all"
                    onClick={toggleMenu}
                  >
                    My Bookings
                  </Link>
                </>
              )}

              {isLoggedIn && userRole === 'admin' && (
                <>
                  <Link 
                    to="/admin-dashboard" 
                    className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-3 rounded-lg transition-all"
                    onClick={toggleMenu}
                  >
                    Dashboard
                  </Link>
                  <Link 
                    to="/create-bunk" 
                    className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-3 rounded-lg transition-all"
                    onClick={toggleMenu}
                  >
                    Add Station
                  </Link>
                  <Link 
                    to="/manage-bunks" 
                    className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-3 rounded-lg transition-all"
                    onClick={toggleMenu}
                  >
                    Manage
                  </Link>
                </>
              )}

              {!isLoggedIn ? (
                <>
                  <Link 
                    to="/login" 
                    className="text-gray-300 hover:text-green-400 hover:bg-gray-800 px-4 py-3 rounded-lg transition-all"
                    onClick={toggleMenu}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-3 rounded-lg hover:from-green-600 hover:to-green-700 transition-all font-semibold text-center"
                    onClick={toggleMenu}
                  >
                    Get Started
                  </Link>
                </>
              ) : (
                <button 
                  onClick={() => {
                    handleLogout();
                    toggleMenu();
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg transition-all text-left font-medium"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
