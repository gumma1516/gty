import React, { createContext, useState, useContext, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';

interface AuthContextType {
  isAuthenticated: boolean;
  currentUserRole: UserRole | null;
  login: (role: UserRole, user: string, pass: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUserRole, setCurrentUserRole] = useState<UserRole | null>(null);
  const navigate = useNavigate();

  const login = (role: UserRole, user: string, pass: string): boolean => {
    // Hardcoded credentials as per user request
    if (user === 'ggg' && pass === 'fff') {
      setIsAuthenticated(true);
      setCurrentUserRole(role);
      const path = roleToPath(role);
      navigate(path);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUserRole(null);
    navigate('/');
  };
  
  const roleToPath = (role: UserRole) => {
      switch (role) {
          case UserRole.Reception: return '/reception';
          case UserRole.Doctor: return '/doctor';
          case UserRole.Nurse: return '/nurse';
          case UserRole.LabTechnician: return '/lab';
          case UserRole.Patient: return '/patient-portal';
          case UserRole.Billing: return '/billing';
          default: return '/';
      }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, currentUserRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
