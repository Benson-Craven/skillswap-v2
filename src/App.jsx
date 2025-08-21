// src/App.jsx
import Auth from "./Auth";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Wrapper from "./pages/Wrapper";
import LandingPage from "./pages/LandingPage";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div>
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
              <Wrapper>
                <Dashboard />
              </Wrapper>
            }
          />

          {/* AUTH */}
          <Route path="/auth" element={<Auth />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
