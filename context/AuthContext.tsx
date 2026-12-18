import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authApi, TOKEN_STORAGE_KEY } from '../services/api';
import { PendingBookingDraft, UserSummary } from '../types';

const PENDING_DRAFT_KEY = 'oxywall_pending_booking';

interface AuthContextValue {
  user: UserSummary | null;
  token: string | null;
  loading: boolean;
  pendingDraft: PendingBookingDraft | null;
  login: (email: string, password: string) => Promise<UserSummary>;
  register: (payload: {
    fullName: string;
    email: string;
    phoneNumber: string;
    password: string;
    confirmPassword: string;
  }) => Promise<UserSummary>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  savePendingDraft: (draft: PendingBookingDraft) => void;
  clearPendingDraft: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_STORAGE_KEY));
  const [user, setUser] = useState<UserSummary | null>(null);
  const [loading, setLoading] = useState<boolean>(() => Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)));
  const [pendingDraft, setPendingDraft] = useState<PendingBookingDraft | null>(() => {
    try {
      const raw = sessionStorage.getItem(PENDING_DRAFT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const storedToken = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!storedToken) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const me = await authApi.me();
      setUser(me);
      setToken(storedToken);
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  }, [logout]);

  useEffect(() => {
    refreshUser();
  }, [refreshUser]);

  useEffect(() => {
    const handleUnauthorized = () => logout();
    window.addEventListener('oxywall:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('oxywall:unauthorized', handleUnauthorized);
  }, [logout]);

  const login = async (email: string, password: string): Promise<UserSummary> => {
    const res = await authApi.login({ email, password });
    localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
    setToken(res.token);
    setUser(res.user);
    return res.user;
  };

  const register = async (payload: {
    fullName: string;
    email: string;
    phoneNumber: string;
    password: string;
    confirmPassword: string;
  }): Promise<UserSummary> => {
    const res = await authApi.register(payload);
    localStorage.setItem(TOKEN_STORAGE_KEY, res.token);
    setToken(res.token);
    setUser(res.user);
    return res.user;
  };

  const savePendingDraft = (draft: PendingBookingDraft) => {
    setPendingDraft(draft);
    sessionStorage.setItem(PENDING_DRAFT_KEY, JSON.stringify(draft));
  };

  const clearPendingDraft = () => {
    setPendingDraft(null);
    sessionStorage.removeItem(PENDING_DRAFT_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        pendingDraft,
        login,
        register,
        logout,
        refreshUser,
        savePendingDraft,
        clearPendingDraft,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
};
