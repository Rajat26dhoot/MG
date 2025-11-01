import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Sparkles, TrendingUp, Shield, Zap, Users } from 'lucide-react';

const Landing = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">

      {/* Mouse Glow */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 transition-all duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(168, 85, 247, 0.25), transparent 50%)`
        }}
      />

      {/* Hero Section */}
      <header className="pt-24 pb-16 text-center relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-8 animate-float">
          <div className="p-5 rounded-2xl shadow-2xl bg-gradient-to-br from-purple-600 to-blue-600">
            <BookOpen className="w-16 h-16 md:w-20 md:h-20 text-white animate-pulse-slow" />
          </div>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-300 to-pink-300 bg-clip-text text-transparent leading-tight">
          Assignment Manager
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-gray-300 px-2">
          The modern platform for managing, submitting, and evaluating academic assignments seamlessly.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6">
          <button
            onClick={() => {
              login({ id: 'student_1', name: 'Alice', role: 'student' });
              navigate('/student');
            }}
            className="relative px-8 sm:px-10 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold bg-blue-600 hover:bg-blue-500 transition shadow-xl hover:shadow-blue-500/50 group w-full sm:w-auto"
          >
            <span className="flex items-center justify-center gap-2 relative z-10">
              Enter as Student <Users className="w-5 h-5" />
            </span>
            <span className="absolute inset-0 bg-blue-400 opacity-0 group-hover:opacity-20 blur-xl transition" />
          </button>

          <button
            onClick={() => {
              login({ id: 'admin_1', name: 'Sarah', role: 'admin' });
              navigate('/admin');
            }}
            className="relative px-8 sm:px-10 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold bg-purple-600 hover:bg-purple-500 transition shadow-xl hover:shadow-purple-500/50 group w-full sm:w-auto"
          >
            <span className="flex items-center justify-center gap-2 relative z-10">
              Enter as Admin <Shield className="w-5 h-5" />
            </span>
            <span className="absolute inset-0 bg-purple-400 opacity-0 group-hover:opacity-20 blur-xl transition" />
          </button>
        </div>
      </header>


      {/* Animations */}
      <style jsx>{`
        @keyframes float { 
          0%,100% { transform: translateY(0) } 
          50% { transform: translateY(-12px) } 
        }
        @keyframes pulse-slow { 
          0%,100% { opacity: 1 } 
          50% { opacity: 0.7 } 
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Landing;
