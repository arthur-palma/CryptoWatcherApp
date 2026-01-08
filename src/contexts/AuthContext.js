import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useEffect, useState } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStorageData() {
      try {
        const storedToken = await AsyncStorage.getItem('@CW:token');
        const storedUser = await AsyncStorage.getItem('@CW:user');

        if (storedToken && storedUser) {
          api.defaults.headers.Authorization = `Bearer ${storedToken}`;
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    loadStorageData();
  }, []);

  async function signIn(email, password) {
    const response = await api.post('/auth/login', { email, password });
    
    const { token, username, name } = response.data; 

    api.defaults.headers.Authorization = `Bearer ${token}`;

    const userData = { 
      username, 
      email, 
      name 
    };

    await AsyncStorage.setItem('@CW:token', token);
    await AsyncStorage.setItem('@CW:user', JSON.stringify(userData));

    setUser(userData);
  }

  async function signOut() {
    await AsyncStorage.clear();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ signed: !!user, user, signIn, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
};