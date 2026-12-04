import React, { createContext, useContext, useState } from 'react';

import { request } from '../api/client';

type AuthContextValue = {
  isAuthenticated: boolean;
  signIn: (username: string, password: string) => Promise<boolean>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const signIn = async (username: string, password: string) => {
    try {
      const result = await request<{ success: boolean }>('/sign-in', { method: 'POST', body: JSON.stringify({ username: username.trim(), password }) });
      setIsAuthenticated(result.success);
      return result.success;
    } catch (error) {
      if (error instanceof Error && error.message === 'API error: 401') return false;
      throw error;
    }
  };

  const signOut = () => setIsAuthenticated(false);

  return (
    <AuthContext.Provider value={{ isAuthenticated, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used within AuthProvider');
  return value;
}
