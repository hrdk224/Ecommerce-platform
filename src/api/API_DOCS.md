# API Controllers Documentation

This document explains how to use the centralized API controllers in the ecommerce platform.

## Overview

All business logic is centralized in the `src/api/controllers/` directory. This ensures:
- Single source of truth for all operations
- Easy switching between mock and real backend APIs
- Easy to maintain and test
- Clear separation of concerns

---

## Product Controller

**File:** `src/api/controllers/productController.js`

Handles all product-related operations.

### Methods

#### `getAllProducts()`

Returns all products in the catalog.

```javascript
const products = await productController.getAllProducts();
// Returns: [{ id, name, price, category, isConfigurable, imageUrl }, ...]
```

#### `getProductById(id)`

Returns a single product by ID.

```javascript
const product = await productController.getProductById('core-laptop-13');
// Returns: { id, name, price, category, isConfigurable, imageUrl }
// Throws: Error if product not found
```

#### `getProductsByCategory(category)`

Returns all products in a specific category.

```javascript
const laptops = await productController.getProductsByCategory('laptops');
// Supported categories: laptops, workstations, accessories, keyboards, displays, apparel
```

#### `getConfigurableProducts()`

Returns only products that can be customized.

```javascript
const configurable = await productController.getConfigurableProducts();
// Returns: [laptops and workstations with isConfigurable: true]
```

#### `getAccessories()`

Returns only non-configurable products (accessories).

```javascript
const accessories = await productController.getAccessories();
```

#### `searchProducts(query)`

Search products by name.

```javascript
const results = await productController.searchProducts('CORE');
// Case-insensitive search
```

#### `getFeaturedProducts()`

Returns featured/trending products.

```javascript
const featured = await productController.getFeaturedProducts();
```

---

## Auth Controller

**File:** `src/api/controllers/authController.js`

Handles all authentication operations.

### Methods

#### `login(email, password)`

Authenticates user with email and password.

```javascript
try {
  const user = await authController.login('user@example.com', 'password123');
  // Returns: { name, email, shippingAddress, savedConfigs, orders }
} catch (error) {
  console.error(error.message);
  // Possible errors: 'Email and password are required'
  //                   'Invalid email format'
}
```

#### `signup(name, email, password)`

Creates a new user account.

```javascript
try {
  const user = await authController.signup('John Doe', 'john@example.com', 'password123');
  // Returns: { name, email, shippingAddress, savedConfigs, orders }
} catch (error) {
  console.error(error.message);
  // Possible errors: 'Name, email, and password are required'
  //                   'Invalid email format'
  //                   'Password must be at least 6 characters'
}
```

#### `sendOtp(email)`

Sends OTP code to user's email (mock implementation).

```javascript
try {
  const result = await authController.sendOtp('user@example.com');
  // Returns: { success: true, message: '...', expiresIn: 300 }
} catch (error) {
  console.error(error.message);
}
```

#### `verifyOtp(email, otpCode)`

Verifies the OTP code sent to user's email.

```javascript
try {
  const result = await authController.verifyOtp('user@example.com', '123456');
  // Returns: { success: true, verified: true }
  // otpCode must be exactly 6 digits
} catch (error) {
  console.error(error.message);
  // Possible errors: 'Invalid OTP code'
}
```

#### `logout()`

Logs out the current user.

```javascript
await authController.logout();
// Returns: { success: true }
```

---

## Order Controller

**File:** `src/api/controllers/orderController.js`

Handles all order-related operations.

### Methods

#### `createOrder(orderData)`

Creates a new order.

```javascript
try {
  const order = await orderController.createOrder({
    items: [
      { name: 'Product 1', price: 100, quantity: 2, specs: null },
      { name: 'Product 2', price: 50, quantity: 1, specs: null }
    ],
    total: 250.50,
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    userEmail: 'user@example.com'
  });
  
  // Returns: {
  //   id: 'ORD-5123-A',
  //   date: '2024-06-29',
  //   status: 'Processing',
  //   total: 250.50,
  //   items: [...],
  //   shippingAddress: {...},
  //   createdAt: '2024-06-29T10:30:00.000Z'
  // }
} catch (error) {
  console.error(error.message);
  // Possible errors: 'Order must contain at least one item'
  //                   'Invalid order total'
  //                   'Shipping address is required'
}
```

#### `getUserOrders(userEmail)`

Gets all orders for a specific user.

```javascript
try {
  const orders = await orderController.getUserOrders('user@example.com');
  // Returns: [{ id, date, status, total, items, shippingAddress }, ...]
} catch (error) {
  console.error(error.message);
}
```

#### `getOrderById(orderId)`

Gets a single order by ID.

```javascript
try {
  const order = await orderController.getOrderById('ORD-5123-A');
  // Returns: { id, date, status, total, items, shippingAddress, ... }
} catch (error) {
  console.error(error.message);
  // Possible errors: 'Order not found: ORD-5123-A'
}
```

#### `updateOrderStatus(orderId, status)`

Updates the status of an order (admin only).

```javascript
try {
  const result = await orderController.updateOrderStatus('ORD-5123-A', 'Shipped');
  // Returns: { success: true, orderId, newStatus: 'Shipped' }
  // Valid statuses: Processing, Shipped, Delivered, Cancelled
} catch (error) {
  console.error(error.message);
}
```

#### `getAllOrders()`

Gets all orders in the system (admin only).

```javascript
try {
  const allOrders = await orderController.getAllOrders();
  // Returns: [{ id, date, status, total, items, ... }, ...]
} catch (error) {
  console.error(error.message);
}
```

---

## Cart Controller

**File:** `src/api/controllers/cartController.js`

Pure utility functions for cart operations (no API calls).

### Methods

#### `addToCart(item)`

Prepares an item for adding to cart.

```javascript
try {
  const cartItem = cartController.addToCart({
    id: 'core-laptop-13',
    name: 'CORE MODULAR LAPTOP (13-inch)',
    price: 1199,
    quantity: 1,
    type: 'laptop',
    specs: { processor: 'Intel i7', ram: '16GB' }
  });
  
  // Returns: { ...item, quantity: 1, addedAt: '...' }
  // For custom products (laptop, workstation), adds unique ID with timestamp
} catch (error) {
  console.error(error.message);
  // Possible errors: 'Item must have id, name, and price'
}
```

#### `removeFromCart(cartItems, itemId)`

Removes item from cart array.

```javascript
const updated = cartController.removeFromCart(cartItems, 'core-laptop-13');
// Returns: cartItems without the removed item
```

#### `updateQuantity(cartItems, itemId, quantity)`

Updates quantity of an item in cart.

```javascript
const updated = cartController.updateQuantity(cartItems, 'core-laptop-13', 2);
// If quantity <= 0, removes the item instead
// Returns: updated cartItems array
```

#### `calculateSubtotal(cartItems)`

Calculates the subtotal (before tax).

```javascript
const subtotal = cartController.calculateSubtotal(cartItems);
// Returns: number (e.g., 2398.00)
```

#### `calculateTax(subtotal, taxRate)`

Calculates tax amount.

```javascript
const tax = cartController.calculateTax(2398.00, 0.08);
// Returns: 191.84
// Default tax rate is 0.08 (8%)
```

#### `calculateTotal(cartItems, taxRate)`

Calculates total with tax.

```javascript
const total = cartController.calculateTotal(cartItems, 0.08);
// Returns: number (subtotal + tax)
```

#### `getCartSummary(cartItems)`

Gets complete cart summary in one call.

```javascript
const summary = cartController.getCartSummary(cartItems);
// Returns: {
//   itemCount: 3,           // Total quantity
//   itemsUnique: 2,         // Number of unique products
//   subtotal: 2398.00,
//   tax: 191.84,
//   total: 2589.84,
//   shipping: 0
// }
```

#### `validateCheckout(cartItems, user)`

Validates that checkout can proceed.

```javascript
try {
  cartController.validateCheckout(cartItems, user);
  // Returns: true if valid
} catch (error) {
  console.error(error.message);
  // Possible errors: 'Cart is empty'
  //                   'User must be logged in to checkout'
  //                   'Shipping address is required'
  //                   'Invalid item in cart: ...'
}
```

---

## Usage Examples

### Example 1: Browse Products

```javascript
import { productController } from '@/api';

// Get all laptops
const laptops = await productController.getProductsByCategory('laptops');

// Filter and display
laptops.forEach(laptop => {
  console.log(`${laptop.name} - $${laptop.price}`);
});
```

### Example 2: User Login

```javascript
import { authController } from '@/api';

async function handleLogin(email, password) {
  try {
    const user = await authController.login(email, password);
    // Save to context
    setUser(user);
  } catch (error) {
    // Show error to user
    showError(error.message);
  }
}
```

### Example 3: Checkout Flow

```javascript
import { cartController, orderController } from '@/api';

async function handleCheckout(cartItems, user) {
  try {
    // Validate cart
    cartController.validateCheckout(cartItems, user);
    
    // Get summary
    const summary = cartController.getCartSummary(cartItems);
    
    // Create order
    const order = await orderController.createOrder({
      items: cartItems,
      total: summary.total,
      shippingAddress: user.shippingAddress,
      userEmail: user.email
    });
    
    // Navigate to success page
    navigate(`/order-success/${order.id}`);
  } catch (error) {
    showError(error.message);
  }
}
```

### Example 4: Search Products

```javascript
import { productController } from '@/api';

async function searchProducts(query) {
  const results = await productController.searchProducts(query);
  return results;
}
```

---

## Error Handling

All controllers throw errors with descriptive messages. Always use try-catch:

```javascript
try {
  const result = await controller.someMethod(args);
} catch (error) {
  // error.message contains the error description
  console.error(error.message);
}
```

---

## Switching to Real Backend

To switch from mock to real backend APIs:

1. Create `src/api/services/backend.js` with real API calls
2. Update each controller to check `API_CONFIG.USE_MOCK_DATA`
3. Set `USE_MOCK_DATA: false` in `src/api/constants.js`

Example:

```javascript
// src/api/controllers/productController.js
import { API_CONFIG } from '../constants.js';
import { backendAPI } from '../services/backend.js';
import { PRODUCTS } from '../data/products.js';

export const productController = {
  getAllProducts: async () => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      return backendAPI.products.getAll();
    }
    return Promise.resolve(PRODUCTS);
  }
};
```

---

## Mock Delays

Controllers simulate network delays for realistic testing:
- Product queries: instant
- Auth operations: 500ms
- OTP operations: 300ms
- Order operations: 800ms

These can be configured in `src/api/constants.js`.
