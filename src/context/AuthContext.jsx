import { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import { authService } from '../services/authService';
import { isApiConfigured } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => isApiConfigured() && authService.hasToken());

  useEffect(() => {
    let active = true;
    if (!isApiConfigured() || !authService.hasToken()) {
      setLoading(false);
      return undefined;
    }

    authService
      .getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const register = useCallback(async (formData) => {
    const created = await authService.registerTutor(formData);
    setUser(created);
    return created;
  }, []);

  const login = useCallback(async (credentials) => {
    const signedIn = await authService.loginTutor(credentials);
    setUser(signedIn);
    return signedIn;
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      apiConnected: isApiConfigured(),
      register,
      login,
      logout,
    }),
    [user, loading, register, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
