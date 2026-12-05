import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

interface UserContextType {
  user: User | null;
  isAuthenticated: boolean;
  loginCode: string;
  setLoginCode: (code: string) => void;
  login: (user: User, code?: string) => boolean;
  logout: () => void;
  register: (user: User) => void;
  validateCode: (code: string) => boolean;
  setUser: (user: User | null) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loginCode, setLoginCode] = useState<string>('ngami001');

  // Load user and login code from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('herbal_user');
    const storedCode = localStorage.getItem('herbal_login_code');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('herbal_user');
      }
    }
    if (storedCode) {
      setLoginCode(storedCode);
    }
  }, []);

  // Save user to localStorage when it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('herbal_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('herbal_user');
    }
  }, [user]);

  // Save login code to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('herbal_login_code', loginCode);
  }, [loginCode]);

  const validateCode = (code: string): boolean => {
    return code === loginCode;
  };

  const login = (userData: User, code?: string): boolean => {
    // If code is provided, validate it
    if (code !== undefined) {
      if (!validateCode(code)) {
        return false;
      }
    }
    setUser(userData);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const register = (userData: User) => {
    setUser(userData);
  };

  return (
    <UserContext.Provider value={{
      user,
      isAuthenticated: !!user,
      loginCode,
      setLoginCode,
      login,
      logout,
      register,
      validateCode,
      setUser
    }}>
      {children}
    </UserContext.Provider>
  );
}