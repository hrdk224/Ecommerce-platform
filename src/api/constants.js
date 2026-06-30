// API Constants - Centralized configuration
// Update these values when switching to real backend

// API Configuration
export const API_CONFIG = {
  // Set this to your backend URL when ready
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  TIMEOUT: 10000,
  MOCK_DELAY: 300, // Simulate network delay in ms
  USE_MOCK_DATA: false, // Set to false when backend is ready
};

// Tax Configuration
export const TAX_CONFIG = {
  DEFAULT_RATE: 0.08, // 8% tax
  CURRENCY: 'USD',
};

// Shipping Configuration
export const SHIPPING_CONFIG = {
  FREE_ABOVE: 0, // Free shipping on any order
  STANDARD_COST: 0,
  EXPRESS_COST: 0,
};

// Cart Configuration
export const CART_CONFIG = {
  STORAGE_KEY: 'core_tech_cart',
  MAX_QUANTITY_PER_ITEM: 100,
  MIN_ORDER_VALUE: 0,
};

// Auth Configuration
export const AUTH_CONFIG = {
  USER_STORAGE_KEY: 'core_tech_user',
  TOKEN_STORAGE_KEY: 'core_tech_token',
  SESSION_TIMEOUT: 24 * 60 * 60 * 1000, // 24 hours
};

// Product Categories
export const PRODUCT_CATEGORIES = {
  LAPTOPS: 'laptops',
  WORKSTATIONS: 'workstations',
  ACCESSORIES: 'accessories',
  KEYBOARDS: 'keyboards',
  DISPLAYS: 'displays',
  APPAREL: 'apparel',
};

// Order Statuses
export const ORDER_STATUSES = {
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please try again.',
  INVALID_EMAIL: 'Invalid email format.',
  INVALID_PASSWORD: 'Password must be at least 6 characters.',
  REQUIRED_FIELD: 'This field is required.',
  ITEM_NOT_FOUND: 'Item not found.',
  CART_EMPTY: 'Your cart is empty.',
  CHECKOUT_FAILED: 'Checkout failed. Please try again.',
  LOGIN_FAILED: 'Login failed. Please check your credentials.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Logged in successfully!',
  SIGNUP_SUCCESS: 'Account created successfully!',
  LOGOUT_SUCCESS: 'Logged out successfully!',
  ITEM_ADDED: 'Item added to cart!',
  ITEM_REMOVED: 'Item removed from cart!',
  ORDER_SUCCESS: 'Order placed successfully!',
};
