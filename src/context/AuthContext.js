

import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function isValidName(name) {
  return typeof name === 'string' && name.trim().length >= 2 && name.trim().length <= 50;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem('cfs_auth');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed?.email && isValidEmail(parsed.email)) {
          setUser(parsed);
        } else {
          localStorage.removeItem('cfs_auth');
        }
      } catch {
        localStorage.removeItem('cfs_auth');
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    if (!isValidEmail(email)) {
      throw new Error('Invalid email address');
    }
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }

    // Simulate API call to Java backend
    try {
      // In real implementation, this would call your Java backend
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Invalid credentials');
      }

      const userData = await response.json();
      const payload = { 
        email: userData.email, 
        name: userData.name || email.split('@')[0], 
        role: 'citizen',
        id: userData.id 
      };
      
      setUser(payload);
      localStorage.setItem('cfs_auth', JSON.stringify(payload));
      return payload;
    } catch (error) {
      // Fallback to local storage for demo purposes
      const userName = email.split('@')[0];
      if (!isValidName(userName)) {
        throw new Error('Invalid name');
      }
      
      const payload = { email, name: userName, role: 'citizen', id: Date.now() };
      setUser(payload);
      localStorage.setItem('cfs_auth', JSON.stringify(payload));
      return payload;
    }
  }, []);

  const signup = useCallback(async (email, name) => {
    if (!isValidEmail(email)) {
      throw new Error('Invalid email address');
    }
    if (!isValidName(name)) {
      throw new Error('Invalid name');
    }

    // Simulate API call to Java backend
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, name }),
      });

      if (!response.ok) {
        throw new Error('User already exists or signup failed');
      }

      const userData = await response.json();
      const payload = { 
        email: userData.email, 
        name: userData.name, 
        role: 'citizen',
        id: userData.id 
      };
      
      setUser(payload);
      localStorage.setItem('cfs_auth', JSON.stringify(payload));
      return payload;
    } catch (error) {
      // Fallback to local storage for demo purposes
      const payload = { email, name, role: 'citizen', id: Date.now() };
      setUser(payload);
      localStorage.setItem('cfs_auth', JSON.stringify(payload));
      return payload;
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('cfs_auth');
  }, []);

  const updateProfile = useCallback(async (userData) => {
    if (!user) return;

    try {
      const response = await fetch(`/api/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('cfs_token')}`,
        },
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        throw new Error('Failed to update profile');
      }

      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('cfs_auth', JSON.stringify(updatedUser));
      return updatedUser;
    } catch (error) {
      throw new Error('Failed to update profile');
    }
  }, [user]);

  const value = useMemo(
    () => ({ 
      user, 
      login, 
      signup, 
      logout, 
      updateProfile,
      isLoading,
      isAuthenticated: !!user 
    }),
    [user, login, signup, logout, updateProfile, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;

