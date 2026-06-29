# Project Architecture Documentation

## Overview

This project uses a **Controller-based Architecture** where all business logic is centralized in controllers (`src/api/controllers/`), allowing for easy maintenance and seamless switching between mock and real backend APIs.

---

## Directory Structure

```
src/
├── api/                              # Core business logic layer
│   ├── controllers/                  # Business logic (single source of truth)
│   │   ├── productController.js      # Product operations
│   │   ├── authController.js         # Authentication logic
│   │   ├── orderController.js        # Order management
│   │   └── cartController.js         # Cart utilities
│   │
│   ├── data/                         # Mock/seed data
│   │   └── products.js               # Product catalog (for development)
│   │
│   ├── constants.js                  # Centralized configuration
│   ├── API_DOCS.md                   # API documentation
│   └── index.js                      # Central export point
│
├── components/                       # React UI components
│   ├── layout/                       # Layout components
│   ├── sections/                     # Page sections
│   └── ui/                           # Reusable UI elements
│
├── context/                          # React Context (state management)
│   ├── AuthContext.jsx               # Auth state + login/logout
│   └── CartContext.jsx               # Cart state + operations
│
├── pages/                            # Page components
│   ├── Home.jsx
│   ├── Laptops.jsx
│   ├── Workstations.jsx
│   ├── Ecosystem.jsx
│   ├── ShopAll.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Profile.jsx
│   └── OrderSuccess.jsx
│
├── App.jsx                           # Main app with routing
├── main.jsx                          # Entry point
├── index.css                         # Global styles
├── README.md                         # Project overview
├── ARCHITECTURE.md                   # This file
└── vite.config.js                    # Vite configuration
```

---

## Core Concepts

### 1. Controller Pattern

**What:** Controllers are the single source of truth for all business logic.

**Why:** 
- Easy to switch from mock → real backend
- Testable in isolation
- No scattered logic across components
- Clear API contract

**Where:** `src/api/controllers/`

**Example:**

```javascript
// src/api/controllers/productController.js
export const productController = {
  getAllProducts: async () => {
    // In real backend, this would call an API
    return Promise.resolve(PRODUCTS);
  }
};
```

### 2. Configuration Layer

**What:** All configurable values live in one place.

**Why:**
- Easy to change settings globally
- Environment-specific configs
- Mock vs real API switching

**Where:** `src/api/constants.js`

**Example:**

```javascript
export const API_CONFIG = {
  USE_MOCK_DATA: true,  // Toggle between mock and real API
  BASE_URL: 'http://localhost:3000/api'
};
```

### 3. Context API for State

**What:** React Context manages global state (user, cart).

**Why:**
- No prop drilling
- Simple state management
- Works well with controllers

**Where:** `src/context/`

**Example:**

```javascript
// AuthContext.jsx
const login = async (email, password) => {
  const user = await authController.login(email, password);
  setUser(user);  // Update global state
};
```

---

## Data Flow

### Example: Adding a Product to Cart

```
1. User clicks "Add to Cart" button
   ↓
2. Component calls: cartController.addToCart(product)
   ↓
3. Controller validates and prepares the item
   ↓
4. Component calls: context.addToCart(cartItem)
   ↓
5. CartContext updates state and saves to localStorage
   ↓
6. UI re-renders with updated cart
```

### Example: Creating an Order

```
1. User clicks "Checkout"
   ↓
2. Component validates cart using: cartController.validateCheckout()
   ↓
3. Component calls: authContext.addOrder(items, total, address)
   ↓
4. AuthContext calls: orderController.createOrder(data)
   ↓
5. OrderController creates order and saves to localStorage
   ↓
6. Order is returned to context, then to component
   ↓
7. Component navigates to /order-success/{orderId}
```

---

## API Controllers

### productController
- `getAllProducts()` - Get all products
- `getProductById(id)` - Get single product
- `getProductsByCategory(category)` - Filter by category
- `getConfigurableProducts()` - Laptops/workstations
- `getAccessories()` - Non-configurable items
- `searchProducts(query)` - Search by name
- `getFeaturedProducts()` - Featured items

### authController
- `login(email, password)` - Authenticate user
- `signup(name, email, password)` - Create account
- `sendOtp(email)` - Send OTP code
- `verifyOtp(email, code)` - Verify OTP
- `logout()` - Clear session

### orderController
- `createOrder(orderData)` - Create new order
- `getUserOrders(email)` - Get user's orders
- `getOrderById(id)` - Get single order
- `updateOrderStatus(id, status)` - Update status
- `getAllOrders()` - Admin: get all orders

### cartController (Pure Functions)
- `addToCart(item)` - Prepare item for cart
- `removeFromCart(items, id)` - Remove item
- `updateQuantity(items, id, qty)` - Update qty
- `calculateSubtotal(items)` - Get subtotal
- `calculateTax(subtotal, rate)` - Get tax
- `calculateTotal(items, rate)` - Get total
- `getCartSummary(items)` - Full summary
- `validateCheckout(items, user)` - Validate

See [API_DOCS.md](./src/api/API_DOCS.md) for detailed documentation.

---

## Key Design Decisions

### 1. Controllers Handle Business Logic
- Controllers are responsible for all operations
- Components call controllers, not localStorage directly
- Easy to replace mock data with real API calls

### 2. Pure Functions in cartController
- Cart calculations don't need async calls
- cartController methods are pure utility functions
- No localStorage access (CartContext handles that)

### 3. Async/Await Pattern
- All async operations return Promises
- Controllers implement network simulation delays
- Easy to swap with real API endpoints

### 4. Error Handling
- Controllers throw descriptive errors
- Components catch and display errors
- Global error state in contexts

### 5. Mock Data Strategy
- Products stored in `src/api/data/products.js`
- User data in localStorage (per email)
- Orders in localStorage (per user)
- Switch to real API by changing config

---

## How to Switch to Real Backend

### Step 1: Create Backend Service Layer

Create `src/api/services/backend.js`:

```javascript
const BASE_URL = process.env.REACT_APP_API_URL;

export const backendAPI = {
  products: {
    getAll: () => fetch(`${BASE_URL}/products`).then(r => r.json()),
    getById: (id) => fetch(`${BASE_URL}/products/${id}`).then(r => r.json()),
  },
  auth: {
    login: (email, password) =>
      fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      }).then(r => r.json()),
  }
};
```

### Step 2: Update Controllers

```javascript
// src/api/controllers/productController.js
import { API_CONFIG } from '../constants.js';
import { backendAPI } from '../services/backend.js';

export const productController = {
  getAllProducts: async () => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      return backendAPI.products.getAll();
    }
    return Promise.resolve(PRODUCTS);
  }
};
```

### Step 3: Toggle in Constants

```javascript
// src/api/constants.js
export const API_CONFIG = {
  USE_MOCK_DATA: false,  // Switch to real API
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api'
};
```

**That's it!** All components automatically use the real backend.

---

## State Management

### AuthContext
- **Manages:** User, authentication state
- **Methods:** login, signup, logout, updateAddress, saveConfig, addOrder
- **Storage:** localStorage (core_tech_user)

### CartContext
- **Manages:** Shopping cart items
- **Methods:** addToCart, removeFromCart, updateQuantity, clearCart
- **Storage:** localStorage (core_tech_cart)
- **Computes:** cartCount, cartSubtotal, cartSummary

---

## Configuration

All settings in `src/api/constants.js`:

```javascript
// API
API_CONFIG.BASE_URL          // Backend URL
API_CONFIG.USE_MOCK_DATA     // Mock vs real

// Tax & Shipping
TAX_CONFIG.DEFAULT_RATE      // 0.08 (8%)
SHIPPING_CONFIG.FREE_ABOVE   // Free shipping amount

// Categories
PRODUCT_CATEGORIES           // Available categories

// Order Statuses
ORDER_STATUSES              // Processing, Shipped, etc.

// Messages
ERROR_MESSAGES              // Error strings
SUCCESS_MESSAGES            // Success notifications
```

---

## Testing Strategy

### Unit Test Example

```javascript
import { cartController } from '@/api';

describe('cartController', () => {
  it('should calculate total with tax', () => {
    const items = [{ price: 100, quantity: 2 }];
    const total = cartController.calculateTotal(items, 0.08);
    expect(total).toBe(216); // 200 + 16 tax
  });

  it('should validate checkout', () => {
    const user = { shippingAddress: { street: '123 Main' } };
    const items = [{ id: '1', name: 'Test', price: 100 }];
    expect(() => cartController.validateCheckout(items, user)).not.toThrow();
  });
});
```

---

## Development Workflow

### Adding a New Feature

1. **Plan the API** in `productController` (if needed)
2. **Add to constants** in `constants.js` (if needed)
3. **Create component** in `components/`
4. **Call controller** from component
5. **Update context** if global state needed
6. **Test in browser**

### Example: Search Products

```javascript
// 1. Controller already exists
const results = await productController.searchProducts('CORE');

// 2. Component usage
function SearchResults({ query }) {
  const [results, setResults] = useState([]);
  
  useEffect(() => {
    productController.searchProducts(query).then(setResults);
  }, [query]);
  
  return results.map(p => <ProductCard key={p.id} product={p} />);
}
```

---

## Common Patterns

### Pattern 1: List Products by Category

```javascript
import { productController } from '@/api';

const Laptops = () => {
  const [laptops, setLaptops] = useState([]);

  useEffect(() => {
    productController.getProductsByCategory('laptops').then(setLaptops);
  }, []);

  return laptops.map(p => <ProductCard key={p.id} product={p} />);
};
```

### Pattern 2: Add to Cart with Error Handling

```javascript
import { cartController } from '@/api';
import { useCart } from '@/context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    try {
      const item = cartController.addToCart(product);
      addToCart(item);
      showSuccess('Added to cart!');
    } catch (error) {
      showError(error.message);
    }
  };

  return <button onClick={handleAddToCart}>Add to Cart</button>;
};
```

### Pattern 3: Async Operations with Loading

```javascript
import { authController } from '@/api';
import { useAuth } from '@/context/AuthContext';

const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (email, password) => {
    setLoading(true);
    try {
      const result = await login(email, password);
      if (result.success) navigate('/');
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <button disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
    </form>
  );
};
```

---

## Migration Path

### Phase 1: Centralize (✅ DONE)
- Move all business logic to controllers
- Centralize configuration
- Document architecture

### Phase 2: Admin Panel (⏳ TODO)
- Build admin dashboard
- Product CRUD operations
- Order management

### Phase 3: Real Backend (⏳ TODO)
- Implement backend API
- Create backend service layer
- Switch API_CONFIG.USE_MOCK_DATA to false

### Phase 4: Polish (⏳ TODO)
- Add unit tests
- Add error handling UI
- Performance optimization

---

## File Responsibilities

| File | Responsibility |
|------|-----------------|
| `src/api/controllers/*.js` | Business logic, single source of truth |
| `src/api/constants.js` | Configuration, toggles, constants |
| `src/api/data/*.js` | Mock/seed data for development |
| `src/context/*.jsx` | Global state management |
| `src/components/*.jsx` | UI rendering only |
| `src/pages/*.jsx` | Page-level components |
| `App.jsx` | Routing, providers |

**Rule of Thumb:** 
- If it's logic → put in controller
- If it's state → put in context
- If it's display → put in component

---

## Troubleshooting

### Issue: Changes not reflected
**Solution:** Check if component is reading from controller or context correctly.

### Issue: State not persisting
**Solution:** Verify localStorage keys in context match constants.

### Issue: Can't find a function
**Solution:** Check `src/api/index.js` exports and import correctly.

### Issue: API call timing
**Solution:** Adjust mock delays in `constants.js` under `API_CONFIG.MOCK_DELAY`.

---

## Next Steps

1. ✅ Centralize all API logic
2. ⏳ Build admin panel for CRUD
3. ⏳ Implement real backend API
4. ⏳ Add comprehensive tests
5. ⏳ Deploy to production

---

## References

- [API_DOCS.md](./src/api/API_DOCS.md) - Detailed API reference
- [README.md](./README.md) - Project overview
- [src/api/constants.js](./src/api/constants.js) - Configuration reference
