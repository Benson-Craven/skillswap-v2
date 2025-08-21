import React from "react";
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 p-8">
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

      <div className="relative z-10 w-full max-w-4xl bg-white/50 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-2xl border border-white/30 text-center">
        {/* Main Header */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4 leading-tight">
            Exchange Your Skills, Not Your Money.
          </h1>
          <p className="text-xl sm:text-2xl text-gray-700 mb-6">
            Connect with a vibrant local community for skill-swapping.
          </p>
        </div>

        {/* Final CTA Section (top of the page) */}
        <div className="flex flex-col items-center mt-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-4 leading-tight">
            Ready to Start Swapping?
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-lg">
            Join thousands of people in your community who are building connections and exchanging skills for a better future.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full justify-center max-w-xl">
            <input
              type="email"
              placeholder="Enter your email to get early access"
              className="w-full sm:w-2/3 p-4 bg-white/70 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300 placeholder-gray-500"
            />
            <button className="w-full sm:w-1/3 text-center py-4 px-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold rounded-full shadow-lg hover:from-indigo-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105">
              Get Early Access
            </button>
          </div>
        </div>
      </div>
      
      {/* Value Proposition Section (Full Width) */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 mt-12">
        <div className="bg-white/70 rounded-2xl p-6 shadow-lg transform transition-all duration-300 hover:scale-105 text-center">
          <h3 className="text-2xl font-bold text-indigo-700 mb-2">Learn</h3>
          <p className="text-gray-600">
            Pick up a new hobby or master a profession.
          </p>
        </div>
        <div className="bg-white/70 rounded-2xl p-6 shadow-lg transform transition-all duration-300 hover:scale-105 text-center">
          <h3 className="text-2xl font-bold text-purple-700 mb-2">Teach</h3>
          <p className="text-gray-600">
            Share your expertise and build a reputation.
          </p>
        </div>
        <div className="bg-white/70 rounded-2xl p-6 shadow-lg transform transition-all duration-300 hover:scale-105 text-center">
          <h3 className="text-2xl font-bold text-pink-700 mb-2">Connect</h3>
          <p className="text-gray-600">
            Grow your network and build stronger community ties.
          </p>
        </div>
      </div>

      {/* Section for Past Work/Community Showcase (Full Width) */}
      <div className="w-full max-w-4xl text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-6">
          See What Our Members Are Swapping
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Placeholder for skill swap examples */}
          <div className="bg-white/70 p-4 rounded-xl shadow-md transform transition-all duration-300 hover:scale-105">
            <p className="text-sm font-semibold text-indigo-500">CODING ↔ DESIGN</p>
            <p className="text-gray-700 mt-2">"Taught a local designer JavaScript in exchange for a website redesign."</p>
            <p className="text-xs text-gray-500 mt-1">~ Alex & Sarah</p>
          </div>
          <div className="bg-white/70 p-4 rounded-xl shadow-md transform transition-all duration-300 hover:scale-105">
            <p className="text-sm font-semibold text-purple-500">GARDENING ↔ COOKING</p>
            <p className="text-gray-700 mt-2">"Helped a neighbor with their vegetable garden in exchange for weekly cooking lessons."</p>
            <p className="text-xs text-gray-500 mt-1">~ Maria & Joe</p>
          </div>
          <div className="bg-white/70 p-4 rounded-xl shadow-md transform transition-all duration-300 hover:scale-105">
            <p className="text-sm font-semibold text-pink-500">LANGUAGE ↔ MUSIC</p>
            <p className="text-gray-700 mt-2">"Swapped Spanish conversation practice for piano lessons from a local musician."</p>
            <p className="text-xs text-gray-500 mt-1">~ Luis & Emily</p>
          </div>
        </div>
      </div>

      {/* Testimonial Section with Cards (Full Width) */}
      <div className="w-full max-w-4xl text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-6">
          What Our Community Says
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/70 p-6 rounded-2xl shadow-lg border border-white/30 text-left">
            <p className="text-lg italic text-gray-600 mb-4">
              "Finding SkillSwap was a game-changer. I've learned so much and it's all thanks to my wonderful neighbors."
            </p>
            <p className="font-semibold text-gray-800">- David S.</p>
          </div>
          <div className="bg-white/70 p-6 rounded-2xl shadow-lg border border-white/30 text-left">
            <p className="text-lg italic text-gray-600 mb-4">
              "It's a fantastic way to connect and save money. The community is so supportive and the platform is easy to use."
            </p>
            <p className="font-semibold text-gray-800">- Sarah L.</p>
          </div>
        </div>
      </div>
      
      

      {/* Footer Links */}
      <div className="mt-12 text-center text-gray-700">
        <Link to="/login" className="text-indigo-600 hover:underline font-semibold mx-2">
          Log In
        </Link>
        <Link to="/register" className="text-indigo-600 hover:underline font-semibold mx-2">
          Sign Up
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;
