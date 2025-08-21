import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="z-20 w-full  p-4 md:p-6 rounded-b-2xl bg-white/50 backdrop-blur-md shadow-lg border-b border-l border-r border-white/30 flex items-center justify-between sticky top-0">
      <Link to="/" className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
        SkillSwap
      </Link>
      <div className="flex items-center space-x-4">
        <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
          Log In
        </Link>
        <Link 
          to="/register" 
          className="py-2 px-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-full shadow-lg hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
        >
          Sign Up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
