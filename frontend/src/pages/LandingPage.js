import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LandingPage = () => {
  const { isAuthenticated, user } = useAuth();

  // Redirect authenticated users to their respective dashboards
  if (isAuthenticated) {
    if (user.role === 'seller') {
      return <Navigate to="/seller/dashboard" replace />;
    } else {
      return <Navigate to="/buyer/dashboard" replace />;
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-green-800 mb-4">
            Welcome to Sundarbans Marketplace
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Connecting local farmers with buyers. Empowering rural communities through 
            direct-to-consumer trade of fresh, authentic Sundarbans produce.
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Seller Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👨‍🌾</span>
              </div>
              <h2 className="text-2xl font-semibold text-green-800 mb-2">I'm a Seller</h2>
              <p className="text-gray-600">
                List your farm produce and connect directly with buyers
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                <span>Upload product photos and details</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                <span>Set your own prices</span>
              </div>
              <div className="flex items-center">
                <span className="text-green-500 mr-2">✓</span>
                <span>Receive direct calls from buyers</span>
              </div>
            </div>
            <Link
              to="/register?role=seller"
              className="block w-full mt-6 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition text-center font-semibold"
            >
              Register as Seller
            </Link>
          </div>

          {/* Buyer Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛒</span>
              </div>
              <h2 className="text-2xl font-semibold text-blue-800 mb-2">I'm a Buyer</h2>
              <p className="text-gray-600">
                Discover fresh, local produce from Sundarbans farmers
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="text-blue-500 mr-2">✓</span>
                <span>Browse authentic farm products</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-500 mr-2">✓</span>
                <span>See product photos and details</span>
              </div>
              <div className="flex items-center">
                <span className="text-blue-500 mr-2">✓</span>
                <span>Contact sellers directly via phone</span>
              </div>
            </div>
            <Link
              to="/register?role=buyer"
              className="block w-full mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition text-center font-semibold"
            >
              Register as Buyer
            </Link>
          </div>
        </div>

        {/* Existing Users */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Already have an account?
          </p>
          <Link
            to="/login"
            className="inline-block bg-gray-600 text-white py-2 px-6 rounded-lg hover:bg-gray-700 transition"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
