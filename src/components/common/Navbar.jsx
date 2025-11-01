import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, BookOpen } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg sticky top-0 z-[100]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="p-2 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 shadow-md shadow-purple-500/40">
              <BookOpen className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-wide text-white font-poppins">
                Assignment Manager
              </h1>
              <p className="text-xs text-purple-200">
                {currentUser ? (currentUser.role === 'admin' ? 'Admin Dashboard' : 'Student Dashboard') : 'Welcome'}
              </p>
            </div>
          </div>

          {/* User Info */}
          <div className="flex items-center gap-4">
            {currentUser ? (
              <>
                {/* User Badge */}
                <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md hover:bg-white/20 transition">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white capitalize">{currentUser.name}</p>
                    <p className="text-xs text-purple-200 capitalize">{currentUser.role}</p>
                  </div>
                </div>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 transition"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5 text-purple-200 hover:text-white transition" />
                </button>
              </>
            ) : (
              <div className="text-sm text-purple-200">
                Please select a role to continue
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
