import { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { DEFAULT_STUDENT } from '../utils/defaultData';
import { loadFromStorage, saveToStorage, removeFromStorage } from '../utils/storage';
import {
  setAuthToken,
  loginWithMySQL,
  registerWithMySQL,
  updateProfileWithMySQL,
} from '../services/mysqlApi';

const AUTH_STORAGE_KEY = 'unismart_auth_user';
const PROFILE_STORAGE_KEY = 'unismart_student_profile';
const TOKEN_STORAGE_KEY = 'unismart_jwt_token';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadFromStorage(AUTH_STORAGE_KEY, null));
  const [profile, setProfile] = useState(() =>
    loadFromStorage(PROFILE_STORAGE_KEY, DEFAULT_STUDENT)
  );

  useEffect(() => {
    const token = loadFromStorage(TOKEN_STORAGE_KEY, null);
    if (token) setAuthToken(token);
  }, []);

  const login = useCallback((email, password = '') => {
    const existingProfile = loadFromStorage(PROFILE_STORAGE_KEY, DEFAULT_STUDENT);
    const sessionUser = {
      email,
      name: existingProfile.name || DEFAULT_STUDENT.name,
      role: 'student',
      loggedInAt: new Date().toISOString(),
    };
    setUser(sessionUser);
    saveToStorage(AUTH_STORAGE_KEY, sessionUser);

    // Sync with MySQL backend if running locally
    if (password) {
      loginWithMySQL(email, password)
        .then(({ token, student }) => {
          setAuthToken(token);
          saveToStorage(TOKEN_STORAGE_KEY, token);
          const syncedProfile = {
            ...DEFAULT_STUDENT,
            ...student,
            rollNumber: student.roll_number || DEFAULT_STUDENT.rollNumber,
          };
          setProfile(syncedProfile);
          saveToStorage(PROFILE_STORAGE_KEY, syncedProfile);
        })
        .catch(() => {
          // Offline / demo fallback already active
        });
    }

    return sessionUser;
  }, []);

  const register = useCallback(({ name, rollNumber, email, password = '' }) => {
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

    if (password) {
      registerWithMySQL({ name, rollNumber, email, password })
        .then(({ token }) => {
          setAuthToken(token);
          saveToStorage(TOKEN_STORAGE_KEY, token);
        })
        .catch(() => {
          // Offline / demo fallback already active
        });
    }

    return sessionUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setAuthToken(null);
    removeFromStorage(AUTH_STORAGE_KEY);
    removeFromStorage(TOKEN_STORAGE_KEY);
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

    updateProfileWithMySQL(updates).catch(() => {
      // Offline / demo fallback already active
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
