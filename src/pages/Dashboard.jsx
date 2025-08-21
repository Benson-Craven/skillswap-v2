import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../helper/supabaseClient";

function Dashboard() {
  const navigate = useNavigate();
  const [session, setSession] = useState(null);

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate("/login");
      } else {
        setSession(session);
      }
    };
    checkSession();
  }, [navigate]);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error("Error signing out:", error);
      // You can also display a message to the user here
    } else {
      navigate("/login");
    }
  };

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
        <h1 className="text-2xl font-bold text-gray-800">Redirecting to login...</h1>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <div className="relative z-10 w-full max-w-2xl bg-white/50 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-2xl border border-white/30 text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4">
          Welcome to the SkillSwap!
        </h1>
        <p className="text-lg text-gray-700 mb-8">
          You are currently logged in. Get ready to explore new skills and connect with your community.
        </p>
        <button
          onClick={handleLogout}
          className="w-full max-w-xs text-center py-3 px-6 bg-red-500 text-white font-bold rounded-full shadow-lg hover:bg-red-600 transition-all duration-300 transform hover:scale-105"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
