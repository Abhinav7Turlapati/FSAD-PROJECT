import { createContext, useContext, useState, useCallback, useEffect } from 'react';

import {
  getSession,
  saveSession,
  authenticateUser,
} from '../lib/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

  // ✅ Restore session instantly on load
  const [user, setUser] = useState(() => getSession());

  /* =========================
     LOGIN (SINGLE SOURCE)
  ========================= */
  const login = useCallback((email, password) => {

    const authenticatedUser = authenticateUser(email, password);

    if (!authenticatedUser) {
      return { success: false, error: 'Invalid email or password' };
    }

    const userForSession = {
      id: authenticatedUser.id || authenticatedUser.email,
      name: authenticatedUser.name,
      email: authenticatedUser.email,
      role: authenticatedUser.role,
    };

    // ✅ update state FIRST
    setUser(userForSession);

    // ✅ persist session
    saveSession(userForSession);

    return { success: true, user: userForSession };

  }, []);

  /* =========================
     LOGOUT
  ========================= */
  const logout = useCallback(() => {
    setUser(null);
    saveSession(null);
  }, []);

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/* =========================
   HOOK
========================= */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}