import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-xl font-bold">
            Sundarbans Marketplace
          </Link>
          
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm">
                  Welcome, {user?.name} ({user?.role})
                </span>
                {user?.role === 'seller' && (
                  <Link 
                    to="/seller/dashboard" 
                    className="px-3 py-2 rounded hover:bg-green-700 transition"
                  >
                    Seller Dashboard
                  </Link>
                )}
                {user?.role === 'buyer' && (
                  <Link 
                    to="/buyer/dashboard" 
                    className="px-3 py-2 rounded hover:bg-green-700 transition"
                  >
                    Browse Products
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 rounded bg-red-600 hover:bg-red-700 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="px-3 py-2 rounded hover:bg-green-700 transition"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="px-3 py-2 rounded bg-green-500 hover:bg-green-700 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
