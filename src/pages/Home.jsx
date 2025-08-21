import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      {/* Background with a subtle gradient and SVG pattern */}
      <div className="absolute inset-0 z-0 opacity-20">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            fill="none"
            stroke="url(#gradient-2)"
            strokeWidth="0.5"
            d="M0,50 Q25,25 50,50 T100,50"
          />
          <defs>
            <linearGradient id="gradient-2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center bg-white/50 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-2xl border border-white/30">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4 sm:mb-6">
          SkillSwap
        </h1>
        <p className="text-center text-lg text-gray-700 mb-8 max-w-sm">
          Exchange your skills, not your money. Connect and grow with your local community.
        </p>
        <div className="flex flex-col space-y-4 w-full max-w-xs">
          <Link
            to="/register"
            className="w-full text-center py-3 px-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-full shadow-lg hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
          >
            Join the Community
          </Link>
          <Link
            to="/login"
            className="w-full text-center py-3 px-6 text-indigo-600 font-bold border-2 border-indigo-600 rounded-full hover:bg-indigo-50 transition-all duration-300 transform hover:scale-105"
          >
            Already a member? Log In
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;