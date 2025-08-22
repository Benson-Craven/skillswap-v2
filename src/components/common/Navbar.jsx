import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth"; // Import the custom hook to access auth context

function Navbar() {
  const navigate = useNavigate();
  const { session, loading, supabase } = useAuth(); // Consume the context

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Error signing out:", error);
    } else {
      navigate("/login");
    }
  };

  return (
    <nav className="relative z-20 w-full  p-4 md:p-6 rounded-b-2xl bg-white/50 backdrop-blur-md shadow-lg border-b border-l border-r border-white/30 flex items-center justify-between">
      <Link to="/" className="text-xl sm:text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
        SkillSwap
      </Link>
      <div className="flex items-center space-x-4">
        {loading ? (
          <span className="text-gray-600">Loading...</span>
        ) : session ? (
          <>
            <Link to="/dashboard" className="text-indigo-600 font-semibold hover:underline">
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="py-2 px-4 bg-red-500 text-white font-bold rounded-full shadow-lg hover:bg-red-600 transition-all duration-300 transform hover:scale-105"
            >
              Sign Out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
              Log In
            </Link>
            <Link 
              to="/register" 
              className="py-2 px-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-full shadow-lg hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105"
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
