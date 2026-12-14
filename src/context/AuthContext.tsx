import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { request, setAuthToken, setUnauthorizedHandler } from '../api/client';

type AuthUser = {
  id: number;
  username: string;
};

type AuthContextValue = {
  isAuthenticated: boolean;
  token: string | null;
  user: AuthUser | null;
  signIn: (username: string, password: string) => Promise<boolean>;
  signOut: () => void;
};

type SignInResponse = {
  success: boolean;
  token: string;
  user: AuthUser;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);

  const clearAuthentication = useCallback(() => {
    setAuthToken(null);
    setToken(null);
    setUser(null);
    queryClient.clear();
  }, [queryClient]);

  useEffect(() => {
    setUnauthorizedHandler(clearAuthentication);
    return () => setUnauthorizedHandler(null);
  }, [clearAuthentication]);

  const signIn = async (username: string, password: string) => {
    try {
      const result = await request<SignInResponse>('/sign-in', {
        method: 'POST',
        body: JSON.stringify({ username: username.trim(), password }),
      });

      if (!result.success || !result.token || !result.user) return false;

      setAuthToken(result.token);
      setToken(result.token);
      setUser(result.user);
      return true;
    } catch (error) {
      if (error instanceof Error && error.message === 'API error: 401') return false;
      throw error;
    }
  };

  const signOut = clearAuthentication;

  return (
    <AuthContext.Provider value={{
      isAuthenticated: Boolean(token && user),
      token,
      user,
      signIn,
      signOut,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used within AuthProvider');
  return value;
}
