// src/Auth.jsx
import { useState, useEffect } from 'react';
import { supabase } from '../services/supabase/supabaseClient';

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Check for the user session on component mount
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      setMessage(`Error: ${error.message}`);
    } else {
      setMessage('Signup successful! Check your email for a confirmation link.');
      setEmail('');
      setPassword('');
    }
    setLoading(false);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setMessage(`Error: ${error.message}`);
    } else {
      setMessage('Successfully logged in!');
      setEmail('');
      setPassword('');
    }
    setLoading(false);
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) {
      setMessage(`Error: ${error.message}`);
    } else {
      setMessage('Password reset email sent. Check your inbox.');
      setEmail('');
      setPassword('');
    }
    setLoading(false);
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      setMessage(`Error: ${error.message}`);
    } else {
      setMessage('Logged out successfully.');
    }
  };

  // If a user is logged in, show a simple welcome message and logout button
  if (user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen min-w-screen bg-gradient-to-r from-blue-800 to-indigo-900 text-gray-200">
  <div className="p-8 bg-gray-800 bg-opacity-70 rounded-lg shadow-xl text-center backdrop-filter backdrop-blur-sm">
    <h2 className="text-3xl font-extrabold mb-4">Welcome, {user.email}! 👋</h2>
    <p className="text-lg mb-6">You are successfully logged in.</p>
    <button 
      onClick={handleLogout}
      className="px-6 py-3 font-semibold rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
    >
      Log Out
    </button>
  </div>
</div>
    );
  }

  // If no user is logged in, show the authentication forms
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-blue-800 to-indigo-900  text-gray-200 min-w-screen">
    <h1 className="text-4xl font-bold mb-8">Supabase Auth</h1>
    
    <form className="p-8 bg-gray-800 rounded-lg shadow-lg w-full max-w-sm">
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      
      <div className="mb-6">
        <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 rounded-md bg-gray-700 text-gray-200 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      
      <div className="flex flex-col space-y-3">
        <button type="submit" onClick={handleLogin} disabled={loading} className="w-full px-4 py-2 font-semibold rounded-md bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50">
          {loading ? 'Logging in...' : 'Login'}
        </button>
        <button type="button" onClick={handleSignup} disabled={loading} className="w-full px-4 py-2 font-semibold rounded-md bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50">
          {loading ? 'Signing up...' : 'Sign Up'}
        </button>
        <button type="button" onClick={handlePasswordReset} disabled={loading} className="w-full px-4 py-2 font-semibold rounded-md bg-yellow-600 text-white hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 disabled:opacity-50">
          {loading ? 'Sending email...' : 'Reset Password'}
        </button>
      </div>
    </form>
    
    {message && <p class="mt-5 bg-orange-100 border-l-4 border-orange-500 text-orange-700 p-4" role="alert">{message}</p>}
  </div>
  );
}