// src/pages/Home.tsx

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.tsx';

const Home: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center py-20">
        <div className="mb-8">
          <div className="w-24 h-24 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <span className="text-white text-4xl">🍭</span>
          </div>
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Sweet Shop</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Your magical destination for the finest sweets and confections. Discover, manage, and enjoy 
            a delightful collection of treats that will satisfy every sweet tooth.
          </p>
        </div>

        {!user ? (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 rounded-xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Get Started - Join Now
            </Link>
            <Link
              to="/login"
              className="border-2 border-purple-300 text-purple-600 hover:bg-purple-50 px-8 py-4 rounded-xl transition-all duration-200 font-semibold"
            >
              Already a Member? Sign In
            </Link>
          </div>
        ) : (
          <Link
            to="/dashboard"
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 rounded-xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block"
          >
            Go to Dashboard
          </Link>
        )}
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white rounded-2xl shadow-xl mb-20">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why Choose Sweet Shop?
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8 px-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🧁</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Wide Selection</h3>
            <p className="text-gray-600">
              Browse through our extensive catalog of delicious sweets, from classic chocolates to exotic treats.
            </p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔍</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Smart Search</h3>
            <p className="text-gray-600">
              Find your favorite treats easily with our advanced search and filtering system.
            </p>
          </div>
          
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Real-time Updates</h3>
            <p className="text-gray-600">
              Stay updated with live inventory tracking and instant purchase confirmations.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="grid md:grid-cols-4 gap-6 mb-20">
        <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white p-6 rounded-xl text-center shadow-lg">
          <div className="text-3xl font-bold">500+</div>
          <div className="text-pink-100">Sweet Varieties</div>
        </div>
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-xl text-center shadow-lg">
          <div className="text-3xl font-bold">10K+</div>
          <div className="text-purple-100">Happy Customers</div>
        </div>
        <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-6 rounded-xl text-center shadow-lg">
          <div className="text-3xl font-bold">24/7</div>
          <div className="text-indigo-100">Service Available</div>
        </div>
        <div className="bg-gradient-to-r from-teal-500 to-teal-600 text-white p-6 rounded-xl text-center shadow-lg">
          <div className="text-3xl font-bold">99%</div>
          <div className="text-teal-100">Satisfaction Rate</div>
        </div>
      </div>

      {/* Call to Action */}
      {!user && (
        <div className="text-center py-16 bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Ready to Start Your Sweet Journey?
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of sweet lovers who trust Sweet Shop for their confectionery needs.
          </p>
          <Link
            to="/register"
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-4 rounded-xl transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block"
          >
            Create Your Account Today
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;