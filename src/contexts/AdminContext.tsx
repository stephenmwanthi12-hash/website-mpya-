import React, { createContext, useContext, useState, ReactNode } from 'react';

// ============================================================
// ADMIN CREDENTIALS - change these values to update admin access
// ============================================================
export const ADMIN_PASSWORD = 'kidchunde1!';   // Stage 1: admin password
export const ADMIN_SECRET_CODE = 'ngami001';  // Stage 1: secret code
export const ADMIN_PIN = '4678';               // Stage 2: 4-digit PIN
// ============================================================

interface AdminContextType {
  isAdminAuthenticated: boolean;
  adminLogin: () => void;
  adminLogout: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
}

export function AdminProvider({ children }: { children: ReactNode }) {
  // Admin session is separate from the customer session and lives in
  // sessionStorage, so it ends when the browser tab is closed.
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('wolangalan_admin_session') === 'active';
    } catch {
      return false;
    }
  });

  const adminLogin = () => {
    try {
      sessionStorage.setItem('wolangalan_admin_session', 'active');
    } catch {
      // storage unavailable - session just won't persist across refreshes
    }
    setIsAdminAuthenticated(true);
  };

  const adminLogout = () => {
    try {
      sessionStorage.removeItem('wolangalan_admin_session');
    } catch {
      // ignore
    }
    setIsAdminAuthenticated(false);
  };

  return (
    <AdminContext.Provider value={{ isAdminAuthenticated, adminLogin, adminLogout }}>
      {children}
    </AdminContext.Provider>
  );
}
