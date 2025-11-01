import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedUser = localStorage.getItem('auth_user');
        
        if (storedUser) {
          const user = JSON.parse(storedUser);
          setCurrentUser(user);
        }
        // If no stored user, currentUser remains null (user will see Landing page)
      } catch (error) {
        console.error('Error initializing auth:', error);
        // On error, leave currentUser as null
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Login function
  const login = (user) => {
    setCurrentUser(user);
    localStorage.setItem('auth_user', JSON.stringify(user));
  };

  // Logout function
  const logout = () => {
    // Clear user state and remove from localStorage
    setCurrentUser(null);
    localStorage.removeItem('auth_user');
  };

  // Switch role function (for demo purposes)
  const switchRole = () => {
    if (!currentUser) return;

    const newUser = currentUser.role === 'student'
      ? {
          id: 'admin_1',
          name: 'Dr. Sarah Smith',
          email: 'sarah@professor.com',
          role: 'admin'
        }
      : {
          id: 'student_1',
          name: 'Alice Johnson',
          email: 'alice@student.com',
          role: 'student'
        };

    setCurrentUser(newUser);
    localStorage.setItem('auth_user', JSON.stringify(newUser));
  };

  // Update user profile
  const updateUser = (updates) => {
    if (!currentUser) return;

    const updatedUser = {
      ...currentUser,
      ...updates
    };

    setCurrentUser(updatedUser);
    localStorage.setItem('auth_user', JSON.stringify(updatedUser));
  };

  const value = {
    currentUser,
    isLoading,
    login,
    logout,
    switchRole,
    updateUser,
    isAdmin: currentUser?.role === 'admin',
    isStudent: currentUser?.role === 'student'
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;