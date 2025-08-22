// src/App.jsx
import Auth from "./context/Auth";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/common/ProtectedRoute";
import LandingPage from "./pages/LandingPage";
import Navbar from "./components/common/Navbar";
import { AuthProvider } from "./context/AuthContext";
import Footer from "./components/common/Footer";
import ForgotPassword from "./pages/auth/ForgotPassword";

function App() {
  return (
    <div>
      {/* Wrap the application with AuthProvider to provide authentication context */}
      <AuthProvider>
        <BrowserRouter>
          <Navbar />

          {/* Define routes for the application */}
          <Routes>
            {/* HOME */}
            <Route path="/" element={<Home />} />

            {/* LANDING PAGE */}
            <Route path="/landing" element={<LandingPage />} />

            {/* REGISTER */}
            <Route path="/register" element={<Register />} />

            {/* LOGIN */}
            <Route path="/login" element={<Login />} />

            {/* DASHBOARD - CREATE A WRAPPER FOR A SESSION */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            {/* FORGOT PASSWORD */}
            <Route path="/forgot-password" element={<ForgotPassword />} />

            {/* AUTH */}
            <Route path="/auth" element={<Auth />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;
