import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { AUTH_KEYS } from './AuthTypes.js';
import { dummyUsers } from './DummyAuthUsers.js';

export const AuthContext = createContext(null);

export { AuthContext as DummyAuthContext };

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

function makeDummyToken(userId) {
  return `dummy-token-${userId}`;
}

function safeReadRegisteredUsers() {
  try {
    const raw = localStorage.getItem('skillswap-dummy-users');
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function AuthProvider({ children }) {
  const { token: initialToken, user: initialUser } = readInitialAuth();

  const [token, setToken] = useState(initialToken);
  const [user, setUser] = useState(initialUser);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const { token: restoredToken, user: restoredUser } = readInitialAuth();
    setToken(restoredToken);
    setUser(restoredUser);
    setReady(true);
  }, []);

  const persistAuth = useCallback(({ token: nextToken, user: nextUser }) => {
    localStorage.setItem(AUTH_KEYS.token, nextToken);
    localStorage.setItem(AUTH_KEYS.user, JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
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
      await new Promise((resolve) => setTimeout(resolve, 150));

      const registeredUsers = safeReadRegisteredUsers();
      const allUsers = [...dummyUsers, ...registeredUsers];

      const found = allUsers.find((candidate) => candidate.email.toLowerCase() === String(email).toLowerCase());
      if (!found) throw new Error('Invalid credentials');
      if (found.password !== password) throw new Error('Invalid credentials');

      const nextUser = {
        id: found.id,
        name: found.name,
        email: found.email,
        xp: found.xp ?? 0,
      };

      persistAuth({ token: makeDummyToken(found.id), user: nextUser });
    } finally {
      setLoading(false);
    }
  }, [persistAuth]);

  const register = useCallback(async ({ name, email, password }) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 150));

      const emailLower = String(email).toLowerCase();
      const registeredUsers = safeReadRegisteredUsers();
      const allUsers = [...dummyUsers, ...registeredUsers];

      const exists = allUsers.some((candidate) => candidate.email.toLowerCase() === emailLower);
      if (exists) throw new Error('Email already registered');

      const newId = `user_${Date.now()}`;
      const nextUser = {
        id: newId,
        name: name || 'User',
        email: emailLower,
        xp: 0,
      };

      persistAuth({ token: makeDummyToken(newId), user: nextUser });

      localStorage.setItem(
        'skillswap-dummy-users',
        JSON.stringify([
          ...registeredUsers,
          { id: newId, name: nextUser.name, email: nextUser.email, password, xp: nextUser.xp },
        ])
      );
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




