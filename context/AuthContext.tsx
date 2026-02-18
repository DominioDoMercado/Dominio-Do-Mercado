
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { getUsers, getSession, setSession, saveUsers } from '../services/authService';
import { ADMIN_EMAIL } from '../constants';

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => Promise<{success: boolean; message?: string}>;
  register: (name: string, email: string, password: string) => Promise<{success: boolean; message?: string}>;
  logout: () => void;
  isAdmin: boolean;
  checkAccess: (courseId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const session = getSession();
    if (session) {
      const allUsers = getUsers();
      const currentUserData = allUsers.find(u => u.email === session.email);
      if (currentUserData) {
        setUser(currentUserData);
      } else {
        setUser(session);
      }
    }
  }, []);

  const login = async (email: string, password?: string) => {
    await new Promise(r => setTimeout(r, 1500)); // Dramatic loading delay
    const allUsers = getUsers();
    const found = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (found) {
      if (found.password && found.password !== password) {
        return { success: false, message: 'Senha incorreta.' };
      }
      setUser(found);
      setSession(found);
      return { success: true };
    }
    return { success: false, message: 'Usuário não encontrado.' };
  };

  const register = async (name: string, email: string, password: string) => {
    await new Promise(r => setTimeout(r, 1500));
    const allUsers = getUsers();
    
    if (allUsers.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'Este email já está cadastrado.' };
    }

    const newUser: User = {
      name,
      email,
      password,
      isAdmin: email.toLowerCase() === ADMIN_EMAIL.toLowerCase(),
      allowedCourses: [],
    };

    const updatedUsers = [...allUsers, newUser];
    saveUsers(updatedUsers);
    
    setUser(newUser);
    setSession(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setSession(null);
  };

  const isAdmin = user?.email === ADMIN_EMAIL;

  const checkAccess = (courseId: string) => {
    if (!user) return false;
    if (isAdmin) return true;
    return user.allowedCourses.includes(courseId);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAdmin, checkAccess }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
