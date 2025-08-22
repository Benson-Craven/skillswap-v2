import React, { useState } from "react";
import { supabase } from "../../services/supabase/supabaseClient";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      // Do not clear email/password on error for better UX
      return;
    }

    // Supabase returns a user object on successful login
    if (supabase.auth.getSession()) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      {/* Frosted Glass Container */}
      <div className="relative z-10 w-full max-w-md bg-white/50 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-2xl border border-white/30">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-6">
          Log In
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Welcome back to <b>SkillSwap</b>!
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            placeholder="Email address"
            required
            className="p-3 bg-white/70 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 placeholder-gray-500"
          />
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder="Password"
            required
            className="p-3 bg-white/70 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 placeholder-gray-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full text-center py-3 px-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-full shadow-lg hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Logging In..." : "Log In"}
          </button>
        </form>

        {message && (
          <p className="mt-6 text-center text-sm font-medium text-red-600">
            {message}
          </p>
        )}

        <div className="mt-8 text-center text-gray-700">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-indigo-600 hover:underline font-semibold"
          >
            Sign Up
          </Link>
        </div>

        <div className="mt-4 text-center text-gray-500">
          <Link
            to="/forgot-password"
            className="text-indigo-600 hover:text-indigo-700"
          >
            Forgotten your password?
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
