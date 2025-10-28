import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { userApi } from '../utils/api';

const AuthContext = createContext(null);

const TOKEN_CHECK_INTERVAL = 1000 * 60 * 15; // 15 minutes

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check token validity with backend
  const validateToken = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        setUser(null);
        return false;
      }

      const response = await userApi.getProfile();
      const userData = response.data;
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return true;
    } catch (err) {
      console.error('Token validation failed:', err);
      logout();
      return false;
    }
  }, []);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (token && userData) {
          setUser(JSON.parse(userData));
          // Validate token with backend
          await validateToken();
        }
      } catch (err) {
        setError(err.message);
        console.error('Auth initialization error:', err);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, [validateToken]);

  // Periodically validate token
  useEffect(() => {
    if (!user) return;

    const intervalId = setInterval(validateToken, TOKEN_CHECK_INTERVAL);
    return () => clearInterval(intervalId);
  }, [user, validateToken]);

  const login = async (userData, token) => {
    try {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setError(null);
    } catch (err) {
      setError('Login failed: ' + err.message);
      throw err;
    }
  };

  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setError(null);
  }, []);

  const updateUser = async (updatedData) => {
    try {
      const response = await userApi.updateProfile(updatedData);
      const updatedUser = response.data;
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    } catch (err) {
      setError('Failed to update user: ' + err.message);
      throw err;
    }
  };

  const updatePreferences = async (preferences) => {
    try {
      const response = await userApi.updatePreferences(preferences);
      const updatedUser = {
        ...user,
        preferences: response.data.preferences
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return updatedUser;
    } catch (err) {
      setError('Failed to update preferences: ' + err.message);
      throw err;
    }
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        login, 
        logout, 
        loading, 
        error,
        updateUser,
        updatePreferences,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};