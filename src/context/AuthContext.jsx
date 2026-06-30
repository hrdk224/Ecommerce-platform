import React, { createContext, useContext, useState, useEffect } from 'react';
import { authController, orderController } from '../api/index.js';
import { supabase } from '../api/supabaseClient.js';
import { API_CONFIG } from '../api/constants.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('core_tech_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isGetStartedOpen, setIsGetStartedOpen] = useState(false);
  const [getStartedStep, setGetStartedStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          setUser({ id: session.user.id, email: session.user.email, ...session.user.user_metadata });
        }
      });
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setUser({ id: session.user.id, email: session.user.email, ...session.user.user_metadata });
        } else {
          setUser(null);
        }
      });
      return () => subscription.unsubscribe();
    }
  }, []);

  useEffect(() => {
    if (API_CONFIG.USE_MOCK_DATA) {
      if (user) {
        localStorage.setItem('core_tech_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('core_tech_user');
      }
    }
  }, [user]);

  const login = async (email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      const authUser = await authController.login(email, password);
      setUser(authUser);
      return { success: true, user: authUser };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name, email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      const authUser = await authController.register({ name, email, password });
      setUser(authUser);
      return { success: true, user: authUser };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  const socialAuth = async (provider) => {
    setIsLoading(true);
    setError(null);
    try {
      const authUser = await authController.socialLogin(provider);
      setUser(authUser);
      return { success: true, user: authUser };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await authController.logout();
      setUser(null);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  };

  const updateAddress = (address, phone) => {
    if (!user) {
      setError('User not logged in');
      return { success: false, error: 'User not logged in' };
    }
    const updatedUser = { ...user, shippingAddress: address, phone };
    setUser(updatedUser);
    // Persist to the account store so it survives logout and shows in the admin panel.
    authController.updateAccount(user.email, { shippingAddress: address, phone });
    return { success: true };
  };

  const saveConfig = (config) => {
    if (!user) {
      setIsAuthOpen(true);
      return { success: false, error: 'Please log in to save configurations' };
    }

    const updatedConfigs = [
      ...user.savedConfigs,
      { ...config, id: `cfg-${Date.now()}`, savedAt: new Date().toLocaleDateString() }
    ];
    const updatedUser = { ...user, savedConfigs: updatedConfigs };
    setUser(updatedUser);
    localStorage.setItem(`configs_${user.email}`, JSON.stringify(updatedConfigs));
    return { success: true };
  };

  const addOrder = async (orderItems, total, shippingAddress) => {
    setIsLoading(true);
    setError(null);
    try {
      // The canonical order store (orderController) is the single source of truth.
      // Order history is read back fresh from it (so admin status changes show up),
      // rather than caching a divergent copy on the user object.
      const newOrder = await orderController.createOrder({
        items: orderItems,
        total: total,
        shippingAddress: shippingAddress,
        userEmail: user?.email || null,
        customerName: user?.name || null
      });
      return newOrder;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthOpen,
        setIsAuthOpen,
        isGetStartedOpen,
        setIsGetStartedOpen,
        getStartedStep,
        setGetStartedStep,
        isLoading,
        error,
        setError,
        login,
        signup,
        socialAuth,
        logout,
        updateAddress,
        saveConfig,
        addOrder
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
