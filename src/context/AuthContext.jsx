import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [userType, setUserType] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  const login = (type, user) => {
    setUserType(type);
    setCurrentUser(user);
  };

  const logout = () => {
    setUserType(null);
    setCurrentUser(null);
  };

  const value = {
    userType,
    currentUser,
    login,
    logout,
    isAuthenticated: !!userType
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};