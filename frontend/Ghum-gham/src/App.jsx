import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import BottomNav from './components/layout/BottomNav';
import Home from './pages/Home';
import Explore from './pages/Explore';
import LocationDetail from './pages/LocationDetail';
import AddLocation from './pages/AddLocation';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import Auth from './pages/Auth';
import Planner from './pages/Planner';
import Collections from './pages/Collections';
import useStore from './store/useStore';
import { AnimatePresence } from 'framer-motion';

function App() {
  const { darkMode, user, isGuest } = useStore();

  return (
    <Router>
      <div className={`min-h-screen pb-16 md:pb-0 ${darkMode ? 'bg-[#0d1117] text-white' : 'bg-[#f8fafc] text-gray-900 light-mode'}`}>
        <Navbar />
        <main>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={(user || isGuest) ? <Home /> : <Navigate to="/auth" replace />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/location/:id" element={<LocationDetail />} />
              <Route path="/add-location" element={<AddLocation />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/planner" element={<Planner />} />
              <Route path="/saved" element={<Collections />} />
            </Routes>
          </AnimatePresence>
        </main>
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;