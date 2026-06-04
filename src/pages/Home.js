import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const isLoggedIn = localStorage.getItem('user');

  return (
    <div className="text-center py-20 bg-white rounded-2xl shadow-sm border max-w-4xl mx-auto mt-10 p-8">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
        Welcome to the <span className="text-indigo-600">Student Resource Management System</span>
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
        Organize, upload, edit, and access academic resources seamlessly. A unified platform built for modern learning.
      </p>
      <div className="flex justify-center space-x-4">
        {isLoggedIn ? (
          <Link to="/dashboard" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md">
            Go to Dashboard
          </Link>
        ) : (
          <>
            <Link to="/login" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors shadow-md">
              Sign In
            </Link>
            <Link to="/signup" className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors border">
              Create Account
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;