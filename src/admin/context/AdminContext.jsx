import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminAuthController } from '../../api/controllers/adminAuthController.js';

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(() => {
    const saved = localStorage.getItem('admin_session');
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Persist admin session to localStorage
  useEffect(() => {
    if (admin) {
      localStorage.setItem('admin_session', JSON.stringify(admin));
    } else {
      localStorage.removeItem('admin_session');
    }
  }, [admin]);

  // Admin login
  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      const adminSession = await adminAuthController.adminLogin(email, password);
      setAdmin(adminSession);
      return { success: true, admin: adminSession };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Admin logout
  const logout = async () => {
    setIsLoading(true);
    try {
      await adminAuthController.adminLogout();
      setAdmin(null);
      setError(null);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  // Check if admin has specific permission
  const hasPermission = (permission) => {
    if (!admin) return false;
    return admin.permissions && admin.permissions.includes(permission);
  };

  // Check if admin is authenticated
  const isAuthenticated = () => {
    return admin && admin.token ? true : false;
  };

  return (
    <AdminContext.Provider
      value={{
        admin,
        isLoading,
        error,
        setError,
        login,
        logout,
        hasPermission,
        isAuthenticated
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
};
