import { useCallback, useEffect, useMemo, useState } from 'react';
import { AUTH_KEYS } from './AuthTypes.js';
import { AuthContext } from './AuthContextData.js';
import { authApi } from '../api/authApi.js';

function readInitialAuth() {
  try {
    const token = localStorage.getItem(AUTH_KEYS.token);
    if (!token) return { token: null, user: null };

    const rawUser = localStorage.getItem(AUTH_KEYS.user);
    const user = rawUser ? JSON.parse(rawUser) : null;
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

export function AuthProvider({ children }) {
  const { token: initialToken, user: initialUser } = readInitialAuth();

  const [token, setToken] = useState(initialToken);
  const [user, setUser] = useState(initialUser);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      const { token: storedToken } = readInitialAuth();
      if (!storedToken) {
        if (active) setReady(true);
        return;
      }

      try {
        const response = await authApi.me();
        if (active) {
          setToken(storedToken);
          setUser(response.user);
          localStorage.setItem(AUTH_KEYS.user, JSON.stringify(response.user));
        }
      } catch {
        localStorage.removeItem(AUTH_KEYS.token);
        localStorage.removeItem(AUTH_KEYS.user);
        if (active) {
          setToken(null);
          setUser(null);
        }
      } finally {
        if (active) setReady(true);
      }
    };

    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const persistAuth = useCallback((response) => {
    localStorage.setItem(AUTH_KEYS.token, response.token);
    localStorage.setItem(AUTH_KEYS.user, JSON.stringify(response.user));
    setToken(response.token);
    setUser(response.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEYS.token);
    localStorage.removeItem(AUTH_KEYS.user);
    setToken(null);
    setUser(null);
  }, []);

  const login = useCallback(async ({ email, password }) => {
    setLoading(true);
    try {
      const response = await authApi.login({ email, password });
      persistAuth(response);
    } finally {
      setLoading(false);
    }
  }, [persistAuth]);

  const register = useCallback(async ({ name, email, password }) => {
    setLoading(true);
    try {
      const response = await authApi.register({ name, email, password });
      persistAuth(response);
    } finally {
      setLoading(false);
    }
  }, [persistAuth]);

  const value = useMemo(
    () => ({
      user,
      token,
      loading,
      ready,
      isAuthenticated: Boolean(token && user),
      login,
      register,
      logout,
    }),
    [user, token, loading, ready, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}




