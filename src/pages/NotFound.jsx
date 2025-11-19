import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <h1 className="text-4xl font-bold text-red-500 mb-4">404 - Not Found</h1>
        <p className="text-gray-700 mb-6">The page you are looking for does not exist.</p>
        <Link to="/" className="text-blue-500 hover:text-blue-700 font-bold">
          Go to Homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
