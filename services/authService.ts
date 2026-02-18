import { User } from '../types';
import { ADMIN_EMAIL } from '../constants';

const STORAGE_KEY = 'dominio_mercado_users';
const SESSION_KEY = 'dominio_mercado_session';

// Initialize mock DB if empty
const initDB = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    const initialUsers: User[] = [
      {
        email: ADMIN_EMAIL,
        name: 'Eduardo Admin',
        password: 'admin', // Default password for demo
        isAdmin: true,
        allowedCourses: [], // Admin implicitly has all access in logic
      }
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialUsers));
  }
};

export const getUsers = (): User[] => {
  initDB();
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

export const getSession = (): User | null => {
  const stored = localStorage.getItem(SESSION_KEY);
  return stored ? JSON.parse(stored) : null;
};

export const setSession = (user: User | null) => {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
};