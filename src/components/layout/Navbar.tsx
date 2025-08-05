import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, Menu, X, User, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-800 to-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Car size={28} className="text-white" />
            <span className="font-bold text-xl tracking-tight">ParkSmart</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/" className="px-3 py-2 rounded-md hover:bg-blue-700 transition">Home</Link>
            
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="px-3 py-2 rounded-md hover:bg-blue-700 transition">Dashboard</Link>
                <Link to="/search" className="px-3 py-2 rounded-md hover:bg-blue-700 transition">Find Parking</Link>
                <Link to="/my-bookings" className="px-3 py-2 rounded-md hover:bg-blue-700 transition">My Bookings</Link>
                
                {user?.role === 'security' && (
                  <Link to="/security" className="px-3 py-2 rounded-md hover:bg-blue-700 transition">Security Panel</Link>
                )}
                
                <div className="relative ml-3 group">
                  <button className="flex items-center space-x-1 px-3 py-2 rounded-md hover:bg-blue-700 transition">
                    <User size={18} />
                    <span>{user?.name}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 hidden group-hover:block">
                    <button 
                      onClick={handleLogout}
                      className="flex items-center w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut size={16} className="mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="px-3 py-2 rounded-md hover:bg-blue-700 transition">Login</Link>
                <Link to="/register" className="bg-white text-blue-600 font-medium px-4 py-2 rounded-md hover:bg-gray-100 transition">Register</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-blue-700 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-blue-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              to="/" 
              className="block px-3 py-2 rounded-md hover:bg-blue-600 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            
            {isAuthenticated ? (
              <>
                <Link 
                  to="/dashboard" 
                  className="block px-3 py-2 rounded-md hover:bg-blue-600 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/search" 
                  className="block px-3 py-2 rounded-md hover:bg-blue-600 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Find Parking
                </Link>
                <Link 
                  to="/my-bookings" 
                  className="block px-3 py-2 rounded-md hover:bg-blue-600 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Bookings
                </Link>
                
                {user?.role === 'security' && (
                  <Link 
                    to="/security" 
                    className="block px-3 py-2 rounded-md hover:bg-blue-600 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Security Panel
                  </Link>
                )}
                
                <button 
                  onClick={handleLogout}
                  className="flex items-center w-full text-left px-3 py-2 rounded-md hover:bg-blue-600 transition"
                >
                  <LogOut size={16} className="mr-2" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="block px-3 py-2 rounded-md hover:bg-blue-600 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="block px-3 py-2 rounded-md bg-white text-blue-600 font-medium hover:bg-gray-100 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;