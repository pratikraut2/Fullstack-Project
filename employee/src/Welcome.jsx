import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';

function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-blue-50 flex flex-col">
      <Header />
      <main className="flex-1 w-full mx-auto px-4 py-6 sm:py-14 md:py-20 max-w-7xl">
        <div className="relative rounded-xl backdrop-blur-md bg-white/80 shadow-2xl border border-blue-100 px-6 sm:px-12 md:px-16 py-12 sm:py-20 text-center mb-12 transition-all duration-300">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mb-6 drop-shadow-sm">
            Welcome to <span className="text-blue-700">Employee Portal</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-600 mb-10 font-medium">
            Streamline your employee management with our comprehensive portal. Access employee data, manage records, and more in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center mb-2">
            <Link
              to="/login"
              className="inline-flex items-center justify-center px-8 py-3 sm:px-10 sm:py-4 border border-transparent text-lg font-semibold rounded-full shadow-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white focus:outline-none focus:ring-4 focus:ring-blue-300 transition transform-gpu hover:-translate-y-1 hover:scale-105 duration-200"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center justify-center px-8 py-3 sm:px-10 sm:py-4 border border-blue-400 text-lg font-semibold rounded-full shadow-xl bg-white hover:bg-blue-50 text-blue-700 hover:text-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-200 transition transform-gpu hover:-translate-y-1 hover:scale-105 duration-200"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          <div className="p-8 flex flex-col items-center bg-white/80 border border-blue-100 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-gradient-to-br hover:from-blue-100/70 hover:to-white transition-all group">
            <div className="text-blue-600 mb-5">
              <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">Easy Management</h3>
            <p className="text-base text-gray-600 group-hover:text-blue-700">Add and manage employee records with just a few clicks</p>
          </div>

          <div className="p-8 flex flex-col items-center bg-white/80 border border-blue-100 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-gradient-to-br hover:from-blue-100/70 hover:to-white transition-all group">
            <div className="text-blue-600 mb-5">
              <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">Real-time Updates</h3>
            <p className="text-base text-gray-600 group-hover:text-blue-700">View and update employee information in real-time</p>
          </div>

          <div className="p-8 flex flex-col items-center bg-white/80 border border-blue-100 rounded-2xl shadow-xl hover:shadow-2xl hover:bg-gradient-to-br hover:from-blue-100/70 hover:to-white transition-all group">
            <div className="text-blue-600 mb-5">
              <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-700 transition-colors">Secure Access</h3>
            <p className="text-base text-gray-600 group-hover:text-blue-700">Protected data with secure authentication system</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Welcome;