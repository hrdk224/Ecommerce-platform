// Auth Controller - Handles both Mock local storage and Supabase Authentication
// Checks API_CONFIG.USE_MOCK_DATA to determine backend strategy

import { API_CONFIG } from '../constants.js';
import { supabase } from '../supabaseClient.js';
const ACCOUNTS_KEY = 'core_tech_accounts';

const readAccounts = () => {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to read accounts:', err);
    return [];
  }
};

const writeAccounts = (accounts) => {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch (err) {
    console.error('Failed to write accounts:', err);
  }
};

// Strip the password before handing an account to the app.
const sanitize = (account) => {
  if (!account) return null;
  const { password, ...safe } = account;
  return safe;
};

const isValidEmail = (email) => typeof email === 'string' && /\S+@\S+\.\S+/.test(email);

export const authController = {
  // Register a new account.
  register: async ({ name, email, password }) => {
    if (!name || !email || !password) {
      return Promise.reject(new Error('Name, email, and password are required'));
    }
    if (!isValidEmail(email)) {
      return Promise.reject(new Error('Invalid email format'));
    }
    if (password.length < 6) {
      return Promise.reject(new Error('Password must be at least 6 characters'));
    }

    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name, shippingAddress: null, phone: null, savedConfigs: [] }
        }
      });
      if (error) return Promise.reject(new Error(error.message));
      return data.user ? {
        id: data.user.id,
        email: data.user.email,
        ...data.user.user_metadata
      } : null;
    }

    await new Promise(resolve => setTimeout(resolve, 300));
    const accounts = readAccounts();
    const normalizedEmail = email.toLowerCase();
    if (accounts.some(a => a.email === normalizedEmail)) {
      return Promise.reject(new Error('An account with this email already exists'));
    }

    const account = {
      name,
      email: normalizedEmail,
      password,
      phone: null,
      shippingAddress: null,
      savedConfigs: [],
      createdAt: new Date().toISOString()
    };
    accounts.push(account);
    writeAccounts(accounts);

    return sanitize(account);
  },

  // Login against a stored account.
  login: async (email, password) => {
    if (!email || !password) {
      return Promise.reject(new Error('Email and password are required'));
    }
    if (!isValidEmail(email)) {
      return Promise.reject(new Error('Invalid email format'));
    }

    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) return Promise.reject(new Error(error.message));
      return {
        id: data.user.id,
        email: data.user.email,
        ...data.user.user_metadata
      };
    }

    await new Promise(resolve => setTimeout(resolve, 300));
    const accounts = readAccounts();
    const account = accounts.find(a => a.email === email.toLowerCase());
    if (!account || account.password !== password) {
      return Promise.reject(new Error('Invalid email or password'));
    }

    return sanitize(account);
  },

  // Social login (demo): create the account on first use, otherwise return it.
  socialLogin: async (provider) => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: provider.toLowerCase()
      });
      if (error) return Promise.reject(new Error(error.message));
      return data; // Usually redirects, so this won't return immediately
    }

    await new Promise(resolve => setTimeout(resolve, 300));
    const email = `${provider.toLowerCase()}@coretech.com`;
    const accounts = readAccounts();
    let account = accounts.find(a => a.email === email);
    let isNewUser = false;
    if (!account) {
      isNewUser = true;
      account = {
        name: `${provider} User`,
        email,
        password: null,
        phone: null,
        shippingAddress: null,
        savedConfigs: [],
        createdAt: new Date().toISOString()
      };
      accounts.push(account);
      writeAccounts(accounts);
    }
    const sanitized = sanitize(account);
    sanitized.isNewUser = isNewUser;
    return sanitized;
  },

  // Persist partial updates to an account (e.g. shipping address, saved configs).
  updateAccount: async (email, patch) => {
    if (!email) return null;

    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return null;
      
      const { data, error } = await supabase.auth.updateUser({
        data: { ...user.user_metadata, ...patch }
      });
      if (error) return null;
      return { id: data.user.id, email: data.user.email, ...data.user.user_metadata };
    }

    const accounts = readAccounts();
    const index = accounts.findIndex(a => a.email === email.toLowerCase());
    if (index === -1) return null;
    accounts[index] = { ...accounts[index], ...patch };
    writeAccounts(accounts);
    return sanitize(accounts[index]);
  },

  // Used by the admin customer view to list registered accounts.
  getAllAccounts: () => {
    if (!API_CONFIG.USE_MOCK_DATA) return []; // Cannot list all auth users from client in Supabase
    return readAccounts().map(sanitize);
  },

  logout: async () => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      await supabase.auth.signOut();
    }
    return { success: true };
  }
};
