# CORE Tech Ecommerce Platform

A modern ecommerce platform for selling tech hardware products (laptops, workstations, and accessories). Built with React 19, Vite, and Tailwind CSS.

**Status:** Development (Internship Project) - Dummy backend with plans for admin panel integration.

---

## 📋 Project Structure

```
src/
├── api/                              # Centralized API & business logic
│   ├── controllers/                  # Business logic controllers
│   │   ├── productController.js      # Product operations
│   │   ├── authController.js         # Authentication logic
│   │   ├── orderController.js        # Order management
│   │   └── cartController.js         # Cart calculations & operations
│   ├── data/                         # Mock data (seed database)
│   │   └── products.js               # Product catalog
│   ├── constants.js                  # Centralized configuration
│   └── index.js                      # API exports
│
├── components/                       # Reusable React components
│   ├── layout/
│   │   ├── Navbar.jsx                # Navigation header
│   │   └── Footer.jsx                # Footer section
│   ├── sections/
│   │   ├── Hero.jsx                  # Hero section
│   │   ├── FeaturedInnovation.jsx    # Featured products
│   │   ├── TrendingGear.jsx          # Trending items
│   │   └── Spotlight.jsx             # Spotlight section
│   └── ui/
│       ├── AuthModal.jsx             # Login/Signup modal
│       ├── GetStartedModal.jsx       # Onboarding flow
│       ├── Button.jsx                # Reusable button
│       └── BentoCard.jsx             # Bento grid card
│
├── context/                          # React Context providers
│   ├── AuthContext.jsx               # Authentication state
│   └── CartContext.jsx               # Shopping cart state
│
├── pages/                            # Page components
│   ├── Home.jsx                      # Landing page
│   ├── Laptops.jsx                   # Laptops category
│   ├── Workstations.jsx              # Workstations category
│   ├── Ecosystem.jsx                 # Ecosystem/accessories
│   ├── ShopAll.jsx                   # All products
│   ├── ProductDetails.jsx            # Product detail view
│   ├── Cart.jsx                      # Shopping cart
│   ├── Profile.jsx                   # User profile
│   └── OrderSuccess.jsx              # Order confirmation
│
├── App.jsx                           # Main app component with routing
├── main.jsx                          # Entry point
├── index.css                         # Global styles
└── data/                             # (LEGACY - being migrated to api/data/)
    └── products.js                   # (Deprecated - use api/data/products.js)
```

---

## 🔌 API Controller Architecture

The project uses a **controller-based architecture** for managing all business logic. This approach ensures that:
- All dummy content is in one place
- Easy to swap with real backend APIs later
- Controllers can be tested independently
- Business logic is separated from UI components

### Controllers Overview

#### 1. **productController.js**
Handles all product-related operations:
```javascript
import { productController } from '@/api';

// Get all products
await productController.getAllProducts();

// Get by ID
await productController.getProductById('core-laptop-13');

// Get by category
await productController.getProductsByCategory('laptops');

// Search
await productController.searchProducts('CORE');
```

#### 2. **authController.js**
Handles authentication (dummy implementation):
```javascript
import { authController } from '@/api';

// Login
await authController.login(email, password);

// Signup
await authController.signup(name, email, password);

// Verify OTP
await authController.verifyOtp(email, otpCode);

// Send OTP
await authController.sendOtp(email);

// Logout
await authController.logout();
```

#### 3. **orderController.js**
Handles order management:
```javascript
import { orderController } from '@/api';

// Create order
await orderController.createOrder({
  items: cartItems,
  total: 2500.50,
  shippingAddress: {...},
  userEmail: 'user@example.com'
});

// Get user orders
await orderController.getUserOrders(userEmail);

// Get single order
await orderController.getOrderById(orderId);

// Update status (admin)
await orderController.updateOrderStatus(orderId, 'Shipped');
```

#### 4. **cartController.js**
Cart business logic (no API call, pure functions):
```javascript
import { cartController } from '@/api';

// Add item
const newItem = cartController.addToCart(item);

// Update quantity
const updated = cartController.updateQuantity(cartItems, itemId, 5);

// Calculate summary
const summary = cartController.getCartSummary(cartItems);
// Returns: { itemCount, subtotal, tax, total, shipping }

// Validate checkout
cartController.validateCheckout(cartItems, user);
```

---

## 🔄 How to Use Controllers

### Example: In a React Component

**Before (Direct context call):**
```jsx
import { useCart } from '@/context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  const handleAdd = () => {
    addToCart(product); // Calls context directly
  };
}
```

**After (Using controller):**
```jsx
import { cartController } from '@/api';
import { useCart } from '@/context/CartContext';

function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  const handleAdd = () => {
    try {
      const item = cartController.addToCart(product);
      addToCart(item); // Calls controller first, then context
    } catch (error) {
      console.error('Failed to add item:', error);
    }
  };
}
```

---

## ⚙️ Configuration

All configuration is centralized in `src/api/constants.js`:

```javascript
// API Configuration
API_CONFIG = {
  BASE_URL: 'http://localhost:3000/api',
  USE_MOCK_DATA: true
}

// Tax rate
TAX_CONFIG.DEFAULT_RATE = 0.08

// Product categories
PRODUCT_CATEGORIES = {
  LAPTOPS: 'laptops',
  WORKSTATIONS: 'workstations',
  ACCESSORIES: 'accessories',
  ...
}

// Order statuses
ORDER_STATUSES = {
  PROCESSING: 'Processing',
  SHIPPED: 'Shipped',
  ...
}
```

### Changing Configuration

Just update `src/api/constants.js`:

```javascript
// For production, change this:
USE_MOCK_DATA: true  // Set to false to use real API

// Change base URL:
BASE_URL: process.env.REACT_APP_API_URL || 'https://api.example.com'
```

---

## 🔄 Switching to Real Backend

When you build the admin panel and backend API:

### Step 1: Create Backend Service

Create `src/api/services/backend.js`:

```javascript
export const backendAPI = {
  products: {
    getAll: async () => {
      const response = await fetch(`${API_CONFIG.BASE_URL}/products`);
      return response.json();
    },
    getById: async (id) => {
      const response = await fetch(`${API_CONFIG.BASE_URL}/products/${id}`);
      return response.json();
    },
    // ... other methods
  },
  auth: {
    login: async (email, password) => {
      const response = await fetch(`${API_CONFIG.BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      return response.json();
    },
    // ... other methods
  }
};
```

### Step 2: Update Controllers to Use Backend

Update `src/api/controllers/productController.js`:

```javascript
import { API_CONFIG } from '../constants.js';
import { backendAPI } from '../services/backend.js';
import { PRODUCTS } from '../data/products.js';

export const productController = {
  getAllProducts: async () => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      return backendAPI.products.getAll();
    }
    return Promise.resolve(PRODUCTS);
  },
  // ... rest of controller
};
```

### Step 3: Update Config

```javascript
// src/api/constants.js
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
  USE_MOCK_DATA: false, // Switch to real API
};
```

**That's it!** All components will automatically use the real backend.

---

## 🎯 Current Features

### Frontend
- ✅ Product browsing (laptops, workstations, accessories)
- ✅ Product details with configurator UI
- ✅ Shopping cart with quantity management
- ✅ User authentication (mock/dummy)
- ✅ Checkout flow with address entry
- ✅ Order confirmation page
- ✅ User profile page
- ✅ Responsive design (mobile, tablet, desktop)

### Backend (Dummy)
- ✅ Mock product database
- ✅ Mock authentication
- ✅ Order creation
- ✅ LocalStorage persistence

### Missing (To Be Built)
- ❌ Admin panel for product management
- ❌ Real authentication with password hashing
- ❌ Database integration
- ❌ Payment processing
- ❌ User validation & email verification
- ❌ Product image management
- ❌ Inventory tracking

---

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Development Server

The app runs on `http://localhost:5173` by default (Vite).

---

## 📝 Development Notes

### Mock Data
- Products are stored in `src/api/data/products.js`
- User data is stored in localStorage per user
- Orders are stored in localStorage

### Authentication
- Currently accepts any email/password combo
- Real backend should validate credentials
- OTP flow is mocked

### Cart & Orders
- Cart persists to localStorage
- Orders save to localStorage (per user email)
- Tax rate is hardcoded at 8%
- Shipping is free

### Styling
- Tailwind CSS for utility-first styling
- Custom design system colors in `tailwind.config.js`
- Material Symbols Icons for icons

---

## 🔐 Security Notes (Future)

When integrating with real backend:
- [ ] Add HTTPS/SSL
- [ ] Implement JWT token authentication
- [ ] Hash passwords server-side
- [ ] Validate all inputs server-side
- [ ] Implement CORS properly
- [ ] Add rate limiting
- [ ] Sanitize user inputs
- [ ] Add SQL injection prevention
- [ ] Implement proper session management

---

## 📚 Tech Stack

- **Framework:** React 19.2.6
- **Router:** React Router 7.18.0
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4.3.1
- **Icons:** Material Symbols
- **State Management:** React Context API
- **Storage:** LocalStorage (temporary)

---

## 📦 Dependencies

See `package.json` for complete list. Key dependencies:
- `react@19.2.6` - UI framework
- `react-router-dom@7.18.0` - Client-side routing
- `tailwindcss@4.3.1` - Utility-first CSS
- `vite@8.0.12` - Build tool

---

## 🤝 Contributing

This is an internship project. When making changes:
1. Update controllers in `src/api/controllers/` for business logic
2. Update constants in `src/api/constants.js` for configuration
3. Keep components in `src/components/` for UI only
4. Add mock data to `src/api/data/` as needed

---

## 📞 Support

For questions about the project structure or API controllers, refer to the `src/api/` directory documentation above.

---

## 📄 License

This is an internship project. All rights reserved.

---

## 📋 Next Steps

1. ✅ Centralize all API logic (DONE)
2. ⏳ Build admin panel for product management
3. ⏳ Implement real backend API
4. ⏳ Add payment processing
5. ⏳ Implement real authentication
6. ⏳ Add unit tests
7. ⏳ Deploy to production

---

## 🔗 Quick Links

- **Dummy Data:** `src/api/data/`
- **Controllers:** `src/api/controllers/`
- **Configuration:** `src/api/constants.js`
- **Components:** `src/components/`
- **Pages:** `src/pages/`
