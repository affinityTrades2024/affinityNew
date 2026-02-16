'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '@/lib/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const DEMO_USERS: { email: string; password: string; role: UserRole }[] = [
  { email: 'user@example.com', password: 'password', role: 'user' },
  { email: 'admin@affinity.com', password: 'admin', role: 'admin' },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedUser = localStorage.getItem('demo_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        // Invalid saved user data
        localStorage.removeItem('demo_user');
      }
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    const demoUser = DEMO_USERS.find(
      (u) => u.email === email && u.password === password
    );
    if (demoUser) {
      const userData: User = {
        id: demoUser.role === 'admin' ? '3' : '1',
        email: demoUser.email,
        role: demoUser.role,
        createdAt: new Date().toISOString(),
      };
      setUser(userData);
      if (typeof window !== 'undefined') {
        localStorage.setItem('demo_user', JSON.stringify(userData));
      }
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('demo_user');
    }
  };

  // Always provide the context, even during SSR
  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

