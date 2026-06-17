import React, { createContext, useContext, useState } from 'react';
import { getUsers, saveUsers, getCurrentUser, saveCurrentUser, removeCurrentUser } from '../services/storage';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(getCurrentUser());

  const register = (name, email, password) => {
    const users = getUsers();
    if (users.find(u => u.email === email)) {
      throw new Error('Email already in use');
    }
    
    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    
    const { password: _, ...userWithoutPassword } = newUser;
    setCurrentUser(userWithoutPassword);
    saveCurrentUser(userWithoutPassword);
  };

  const login = (email, password) => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    const { password: _, ...userWithoutPassword } = user;
    setCurrentUser(userWithoutPassword);
    saveCurrentUser(userWithoutPassword);
  };

  const logout = () => {
    setCurrentUser(null);
    removeCurrentUser();
  };

  return (
    <AuthContext.Provider value={{ currentUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
