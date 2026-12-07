import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { DEFAULT_STUDENT } from '../utils/defaultData';
import { loadFromStorage, saveToStorage, removeFromStorage } from '../utils/storage';

const AUTH_STORAGE_KEY = 'unismart_auth_user';
const PROFILE_STORAGE_KEY = 'unismart_student_profile';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadFromStorage(AUTH_STORAGE_KEY, null));
  const [profile, setProfile] = useState(() =>
    loadFromStorage(PROFILE_STORAGE_KEY, DEFAULT_STUDENT)
  );

  const login = useCallback((email) => {
    const existingProfile = loadFromStorage(PROFILE_STORAGE_KEY, DEFAULT_STUDENT);
    const sessionUser = {
      email,
      name: existingProfile.name || DEFAULT_STUDENT.name,
      role: 'student',
      loggedInAt: new Date().toISOString(),
    };
    setUser(sessionUser);
    saveToStorage(AUTH_STORAGE_KEY, sessionUser);
    return sessionUser;
  }, []);

  const register = useCallback(({ name, rollNumber, email }) => {
    const newProfile = {
      ...DEFAULT_STUDENT,
      name: name.trim(),
      rollNumber: rollNumber.trim().toUpperCase(),
      email: email.trim(),
    };
    const sessionUser = {
      email: newProfile.email,
      name: newProfile.name,
      role: 'student',
      loggedInAt: new Date().toISOString(),
    };
    setProfile(newProfile);
    setUser(sessionUser);
    saveToStorage(PROFILE_STORAGE_KEY, newProfile);
    saveToStorage(AUTH_STORAGE_KEY, sessionUser);
    return sessionUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    removeFromStorage(AUTH_STORAGE_KEY);
  }, []);

  const updateProfile = useCallback((updates) => {
    setProfile((prev) => {
      const updated = { ...prev, ...updates };
      saveToStorage(PROFILE_STORAGE_KEY, updated);
      return updated;
    });
    setUser((prev) => {
      if (!prev) return prev;
      const updatedUser = { ...prev, name: updates.name || prev.name };
      saveToStorage(AUTH_STORAGE_KEY, updatedUser);
      return updatedUser;
    });
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      profile,
      login,
      register,
      logout,
      updateProfile,
    }),
    [user, profile, login, register, logout, updateProfile]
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
