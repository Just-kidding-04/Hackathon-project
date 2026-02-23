import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Directory from './pages/Directory';
import ToolDetails from './pages/ToolDetails';
import Dashboard from './pages/Dashboard';
import Favorites from './pages/Favorites';
import Pricing from './pages/Pricing';
import Footer from './components/Footer';
import { Toaster } from 'sonner';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Navbar />
          <main>
            <Routes>
              {/* All pages are public */}
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Auth type="login" />} />
              <Route path="/signup" element={<Auth type="signup" />} />
              <Route path="/directory" element={<Directory />} />
              <Route path="/tool/:id" element={<ToolDetails />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="*" element={<Landing />} />
            </Routes>
          </main>
          <Footer />
          <Toaster position="top-right" richColors />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
