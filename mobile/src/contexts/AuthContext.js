// mobile/src/contexts/AuthContext.js
import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadToken();
  }, []);

  const loadToken = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      if (token) {
        api.defaults.headers.Authorization = `Bearer ${token}`;
        // Opcional: verificar token con /me
        setUser({ token });
      }
    } catch (e) {
      console.log('Error al cargar token:', e);
    }
  };

  const login = async (phone, code) => {
    setIsLoading(true);
    try {
      const res = await api.post('/api/auth/verify-otp', { phone, code });
      await AsyncStorage.setItem('token', res.data.token);
      api.defaults.headers.Authorization = `Bearer ${res.data.token}`;
      setUser({ token: res.data.token, ...res.data.user });
      return res.data;
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const requestOTP = async (phone) => {
    try {
      const res = await api.post('/api/auth/request-otp', { phone });
      return res.data;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem('token');
    setUser(null);
    delete api.defaults.headers.Authorization;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        requestOTP,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};