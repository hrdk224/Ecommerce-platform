// Cart Controller - Centralized cart business logic
// Handles all cart-related calculations and operations.
// NOTE: implemented as standalone functions (not `this`-based) so methods
// can safely call each other regardless of how they are referenced.

const TAX_RATE = 0.08;

// Add item to cart with proper structure
const addToCart = (item) => {
  if (!item || !item.id || !item.name || item.price == null) {
    throw new Error('Item must have id, name, and price');
  }

  // For custom products (workstations, laptops), generate unique ID
  const isCustom = item.type === 'workstation' || item.type === 'laptop';
  const finalId = isCustom ? `${item.id}-${Date.now()}` : item.id;

  return {
    ...item,
    id: finalId,
    quantity: item.quantity || 1,
    addedAt: new Date().toISOString()
  };
};

// Remove item from cart
const removeFromCart = (cartItems, itemId) => {
  if (!Array.isArray(cartItems)) return [];
  return cartItems.filter(item => item.id !== itemId);
};

// Update item quantity
const updateQuantity = (cartItems, itemId, quantity) => {
  if (!Array.isArray(cartItems)) return [];
  if (quantity <= 0) {
    return removeFromCart(cartItems, itemId);
  }
  return cartItems.map(item =>
    item.id === itemId ? { ...item, quantity } : item
  );
};

// Calculate subtotal
const calculateSubtotal = (cartItems) => {
  if (!Array.isArray(cartItems)) return 0;
  return cartItems.reduce((total, item) => {
    const itemTotal = (Number(item.price) || 0) * (Number(item.quantity) || 0);
    return total + itemTotal;
  }, 0);
};

// Calculate tax
const calculateTax = (subtotal, taxRate = TAX_RATE) => {
  return (Number(subtotal) || 0) * taxRate;
};

// Calculate total with tax
const calculateTotal = (cartItems, taxRate = TAX_RATE) => {
  const subtotal = calculateSubtotal(cartItems);
  return subtotal + calculateTax(subtotal, taxRate);
};

// Get cart summary
const getCartSummary = (cartItems) => {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return { itemCount: 0, itemsUnique: 0, subtotal: 0, tax: 0, total: 0, shipping: 0 };
  }

  const subtotal = calculateSubtotal(cartItems);
  const tax = calculateTax(subtotal);
  const total = subtotal + tax;

  return {
    itemCount: cartItems.reduce((count, item) => count + (Number(item.quantity) || 0), 0),
    itemsUnique: cartItems.length,
    subtotal: Math.round(subtotal * 100) / 100,
    tax: Math.round(tax * 100) / 100,
    total: Math.round(total * 100) / 100,
    shipping: 0 // Free shipping
  };
};

// Validate cart before checkout
const validateCheckout = (cartItems, user) => {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    throw new Error('Cart is empty');
  }
  if (!user) {
    throw new Error('User must be logged in to checkout');
  }
  if (!user.shippingAddress) {
    throw new Error('Shipping address is required');
  }
  for (const item of cartItems) {
    if (!item.id || !item.name || item.price == null || !item.quantity) {
      throw new Error(`Invalid item in cart: ${item.name}`);
    }
  }
  return true;
};

export const cartController = {
  addToCart,
  removeFromCart,
  updateQuantity,
  calculateSubtotal,
  calculateTax,
  calculateTotal,
  getCartSummary,
  validateCheckout
};
