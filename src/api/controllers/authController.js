// Auth Controller - Mock account system backed by localStorage.
// Persists real accounts (with passwords) so register/login behave realistically.
// When Supabase is added, only the internals here change; the public methods stay.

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
    await new Promise(resolve => setTimeout(resolve, 300));

    if (!name || !email || !password) {
      return Promise.reject(new Error('Name, email, and password are required'));
    }
    if (!isValidEmail(email)) {
      return Promise.reject(new Error('Invalid email format'));
    }
    if (password.length < 6) {
      return Promise.reject(new Error('Password must be at least 6 characters'));
    }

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
    await new Promise(resolve => setTimeout(resolve, 300));

    if (!email || !password) {
      return Promise.reject(new Error('Email and password are required'));
    }
    if (!isValidEmail(email)) {
      return Promise.reject(new Error('Invalid email format'));
    }

    const accounts = readAccounts();
    const account = accounts.find(a => a.email === email.toLowerCase());
    if (!account || account.password !== password) {
      return Promise.reject(new Error('Invalid email or password'));
    }

    return sanitize(account);
  },

  // Social login (demo): create the account on first use, otherwise return it.
  socialLogin: async (provider) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const email = `${provider.toLowerCase()}@coretech.com`;
    const accounts = readAccounts();
    let account = accounts.find(a => a.email === email);
    if (!account) {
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
    return sanitize(account);
  },

  // Persist partial updates to an account (e.g. shipping address, saved configs).
  updateAccount: async (email, patch) => {
    if (!email) return null;
    const accounts = readAccounts();
    const index = accounts.findIndex(a => a.email === email.toLowerCase());
    if (index === -1) return null;
    accounts[index] = { ...accounts[index], ...patch };
    writeAccounts(accounts);
    return sanitize(accounts[index]);
  },

  // Used by the admin customer view to list registered accounts.
  getAllAccounts: () => readAccounts().map(sanitize),

  logout: async () => {
    return { success: true };
  }
};
