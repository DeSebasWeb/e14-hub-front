import { createContext, useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { AuthUser, AuthState, LoginCredentials } from '../types/auth.ts';
import {
  login as apiLogin,
  logout as apiLogout,
  checkAuth,
} from '../services/authService.ts';

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  // On mount: check if an existing httpOnly cookie session is valid
  useEffect(() => {
    checkAuth()
      .then((user) => setState({ user, isAuthenticated: true, isLoading: false }))
      .catch(() => setState({ user: null, isAuthenticated: false, isLoading: false }));
  }, []);

  // Auto-logout when JWT expires
  useEffect(() => {
    if (!state.user?.expiresAt) return;

    const msUntilExpiry = state.user.expiresAt - Date.now();
    if (msUntilExpiry <= 0) {
      setState({ user: null, isAuthenticated: false, isLoading: false });
      return;
    }

    const timer = setTimeout(() => {
      setState({ user: null, isAuthenticated: false, isLoading: false });
    }, msUntilExpiry);

    return () => clearTimeout(timer);
  }, [state.user?.expiresAt]);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const user: AuthUser = await apiLogin(credentials);
    setState({ user, isAuthenticated: true, isLoading: false });
  }, []);

  const logout = useCallback(async () => {
    await apiLogout();
    setState({ user: null, isAuthenticated: false, isLoading: false });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
