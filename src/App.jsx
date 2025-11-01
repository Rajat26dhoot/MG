import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import StudentDashboard from './components/student/StudentDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
import NotFound from './pages/NotFound';
import Landing from './pages/Landing';

function AppContent() {
  const { currentUser } = useAuth();
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  // 👇 Use useState imported from React (you already imported it)
  const [hideNavbar, setHideNavbar] = useState(false);

  // 👇 Navbar will be hidden when user not logged in, on landing, or hideNavbar is true
  const showNavbar = currentUser && !isLandingPage && !hideNavbar;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white overflow-x-hidden transition-all duration-500">
      {/* Navbar */}
      {showNavbar && (
        <div className="backdrop-blur-md bg-white/5 border-b border-white/10 sticky top-0 z-[100] shadow-lg shadow-purple-500/10">
          <Navbar />
        </div>
      )}

      <main className="relative z-0">
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<Landing />} />

          {/* Student Dashboard */}
          <Route
            path="/student"
            element={
              currentUser?.role === 'student' ? (
                <StudentDashboard />
              ) : currentUser?.role === 'admin' ? (
                <Navigate to="/admin" replace />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              currentUser?.role === 'admin' ? (
                // 👇 Pass setter so AdminDashboard can hide/show navbar
                <AdminDashboard setHideNavbar={setHideNavbar} />
              ) : currentUser?.role === 'student' ? (
                <Navigate to="/student" replace />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          {/* Redirect Based on Role */}
          <Route
            path="/dashboard"
            element={
              currentUser ? (
                currentUser.role === 'admin' ? (
                  <Navigate to="/admin" replace />
                ) : (
                  <Navigate to="/student" replace />
                )
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          {/* 404 Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  const { isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-transparent border-t-purple-400 rounded-full animate-spin" />
          <div className="absolute inset-0 rounded-full border-4 border-purple-700/40 blur-md"></div>
        </div>
        <p className="text-lg text-purple-200 font-medium mt-6">
          Loading <span className="font-semibold text-purple-300">Assignment Manager...</span>
        </p>
      </div>
    );
  }

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
