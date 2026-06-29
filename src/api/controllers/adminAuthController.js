// Admin Authentication Controller
// Handles admin login, logout, and session management
// When backend is ready, replace with real API calls

export const adminAuthController = {
  // Admin login with email and password
  adminLogin: async (email, password) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Validation
    if (!email || !password) {
      return Promise.reject(new Error('Email and password are required'));
    }

    if (!email.includes('@')) {
      return Promise.reject(new Error('Invalid email format'));
    }

    // Mock admin users (in real backend, validate against database)
    const validAdmins = [
      { email: 'admin@coreteach.com', password: 'admin123' },
      { email: 'admin2@coreteach.com', password: 'admin456' }
    ];

    const admin = validAdmins.find(a => a.email === email && a.password === password);

    if (!admin) {
      return Promise.reject(new Error('Invalid email or password'));
    }

    // Create admin session object
    const adminSession = {
      email: admin.email,
      name: admin.email.split('@')[0].toUpperCase() + ' Admin',
      role: 'admin',
      token: `admin_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      permissions: ['products', 'orders', 'categories', 'customers'],
      loginTime: new Date().toISOString()
    };

    return Promise.resolve(adminSession);
  },

  // Verify admin token
  verifyAdminToken: async (token) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));

    if (!token || !token.startsWith('admin_token_')) {
      return Promise.reject(new Error('Invalid or expired token'));
    }

    return Promise.resolve({ valid: true });
  },

  // Admin logout
  adminLogout: async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return Promise.resolve({ success: true });
  }
};
