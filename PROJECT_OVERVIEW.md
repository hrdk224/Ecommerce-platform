# Project Overview

## 📦 CORE Tech Ecommerce Platform

A modern, well-organized React ecommerce platform designed for easy backend integration and admin panel development.

---

## 🎯 Project Status

| Aspect | Status | Details |
|--------|--------|---------|
| Frontend | ✅ Ready | React 19, Vite, Tailwind CSS |
| Architecture | ✅ Refactored | Controller-based, centralized |
| Admin Panel | ⏳ Planned | Share same controllers |
| Backend API | ⏳ Planned | Easy to integrate |
| Documentation | ✅ Complete | 4 markdown files + code docs |

---

## 📚 Documentation Guide

### Start Here
1. **[QUICKSTART.md](./QUICKSTART.md)** - 5-minute setup guide
2. **[README.md](./README.md)** - Project features and overview

### Deep Dives
3. **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Design, patterns, backend integration
4. **[REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md)** - What was changed and why
5. **[src/api/API_DOCS.md](./src/api/API_DOCS.md)** - Complete API reference

### Quick Reference
- **[src/api/constants.js](./src/api/constants.js)** - All configuration in one place
- **[src/api/controllers/](./src/api/controllers/)** - Business logic (productController, authController, orderController, cartController)

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────┐
│        Frontend (React)                  │
│  ├── Components (UI only)               │
│  ├── Pages (Route views)                │
│  └── Context (State: Auth, Cart)        │
└──────────────┬──────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────┐
│     API Layer (Business Logic)           │
│  ├── Controllers ← Single source of truth│
│  │   ├── productController              │
│  │   ├── authController                 │
│  │   ├── orderController                │
│  │   └── cartController                 │
│  ├── Constants (Configuration)          │
│  └── Mock Data (src/api/data/)          │
└──────────────┬──────────────────────────┘
               │
               ↓
      ┌────────────────────┐
      │ Mock Backend OR    │
      │ Real Backend API   │
      │ (Toggle config)    │
      └────────────────────┘
```

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

Open `http://localhost:5173` in your browser.

---

## 📂 Key Files Location

### Controllers (Business Logic)
```
src/api/controllers/
├── productController.js    # Get products, search, filter
├── authController.js       # Login, signup, OTP
├── orderController.js      # Create orders, manage orders
└── cartController.js       # Cart calculations & utilities
```

### Configuration
```
src/api/
├── constants.js            # All settings (API, tax, categories, etc.)
└── data/products.js        # Mock product database
```

### State Management
```
src/context/
├── AuthContext.jsx         # User auth state
└── CartContext.jsx         # Shopping cart state
```

### UI Components
```
src/
├── pages/                  # Page components
├── components/
│   ├── layout/             # Navbar, Footer
│   ├── sections/           # Hero, Featured, etc.
│   └── ui/                 # Buttons, Modals, etc.
└── App.jsx                 # Routes & providers
```

---

## 💡 Design Philosophy

### 1. Controllers are the Source of Truth
- All business logic lives in controllers
- Change it once, works everywhere
- Easy to test in isolation

### 2. Configuration is Centralized
- All configurable values in `constants.js`
- Easy to adjust settings globally
- Easy to add feature flags

### 3. Mock-First Design
- Start with mock data in controllers
- Switch to real API by updating controller + config
- Zero component changes needed

### 4. Separation of Concerns
- **Controllers**: Business logic
- **Contexts**: State management  
- **Components**: UI rendering
- **Constants**: Configuration

---

## 🔄 Data Flow Example

### Scenario: User adds product to cart

```
1. User clicks "Add to Cart" button
   ↓
2. Component calls: cartController.addToCart(product)
   ↓
3. Controller validates & prepares item
   ↓
4. Component receives validated item
   ↓
5. Component calls: context.addToCart(item)
   ↓
6. CartContext updates state
   ↓
7. CartContext saves to localStorage
   ↓
8. UI re-renders with updated cart
```

---

## 🛠️ When to Use What

| Task | Use | Example |
|------|-----|---------|
| Get products | productController | `await productController.getAllProducts()` |
| Filter products | productController | `await productController.getProductsByCategory('laptops')` |
| Add to cart | cartController | `const item = cartController.addToCart(product)` |
| Calculate total | cartController | `cartController.getCartTotal(cartItems)` |
| Login | authController | `await authController.login(email, password)` |
| Create order | orderController | `await orderController.createOrder(data)` |
| Global auth state | AuthContext | `const { user, login } = useAuth()` |
| Global cart state | CartContext | `const { cartItems, addToCart } = useCart()` |
| Configuration | constants.js | `import { TAX_CONFIG } from '@/api'` |

---

## 🎯 Current Features

### ✅ Implemented
- Product browsing (laptops, workstations, accessories)
- Product details page
- Shopping cart with quantity control
- Mock authentication (login/signup)
- Checkout flow with address entry
- Order confirmation page
- User profile page
- Responsive design (mobile, tablet, desktop)
- Product search and filtering

### ⏳ Ready to Build (Same Repo)
- Admin dashboard for product management
- Backend API integration
- Real authentication
- Payment processing
- Inventory management
- Order tracking

---

## 📊 Controller Responsibilities

### productController
```javascript
// Get all products
await productController.getAllProducts()

// Get single product
await productController.getProductById('core-laptop-13')

// Get by category
await productController.getProductsByCategory('laptops')

// Get configurable items (workstations, laptops)
await productController.getConfigurableProducts()

// Search
await productController.searchProducts('CORE')

// Featured products
await productController.getFeaturedProducts()
```

### authController
```javascript
// Authentication
await authController.login(email, password)
await authController.signup(name, email, password)
await authController.logout()

// OTP (for verification)
await authController.sendOtp(email)
await authController.verifyOtp(email, otpCode)
```

### orderController
```javascript
// Create order
await orderController.createOrder({ items, total, shippingAddress, userEmail })

// Get orders
await orderController.getUserOrders(userEmail)
await orderController.getOrderById(orderId)

// Admin operations
await orderController.updateOrderStatus(orderId, 'Shipped')
await orderController.getAllOrders()
```

### cartController (Pure Functions)
```javascript
// Prepare item
cartController.addToCart(item)

// Manage cart
cartController.removeFromCart(cartItems, id)
cartController.updateQuantity(cartItems, id, qty)

// Calculations
cartController.getCartSummary(cartItems)
cartController.calculateTotal(cartItems, taxRate)
cartController.calculateTax(subtotal, rate)

// Validation
cartController.validateCheckout(cartItems, user)
```

---

## 🔌 Integration Checklist

### Backend Ready? ✅ Design Pattern Ready
- [x] API controller structure designed
- [x] Constants for configuration
- [x] Mock data isolated in `src/api/data/`
- [x] No hardcoded values in components

### To Switch to Real Backend
- [ ] Create `src/api/services/backend.js`
- [ ] Update controllers to call backend when `USE_MOCK_DATA: false`
- [ ] Set `API_CONFIG.BASE_URL` to your backend URL
- [ ] Deploy backend API
- [ ] Toggle `USE_MOCK_DATA: false` in constants

**Result:** Entire app uses real API with zero component changes!

---

## 🎓 Learning Path

### For Frontend Developers
1. Read [QUICKSTART.md](./QUICKSTART.md) - Setup
2. Look at `src/components/` - UI components
3. Look at `src/pages/` - Page layouts
4. Read [ARCHITECTURE.md](./ARCHITECTURE.md) - How it works
5. Start modifying components

### For Backend Developers
1. Read [ARCHITECTURE.md](./ARCHITECTURE.md) - System design
2. Look at `src/api/controllers/` - Expected API operations
3. Check `src/api/API_DOCS.md` - API methods and signatures
4. Build backend matching controller interfaces
5. Create `src/api/services/backend.js` to call your API

### For DevOps/Full-Stack
1. Review entire [ARCHITECTURE.md](./ARCHITECTURE.md)
2. Check deployment in [README.md](./README.md)
3. Understand config in `src/api/constants.js`
4. Setup environment variables for `API_CONFIG.BASE_URL`

---

## 📈 Project Growth Path

```
Phase 1 (✅ DONE): Architecture & Refactoring
├── Centralize all logic in controllers
├── Create constants file
├── Document architecture
└── Make components use controllers

Phase 2 (⏳ NEXT): Admin Panel
├── Design admin dashboard
├── Build product CRUD
├── Build order management
├── Use same controllers as frontend

Phase 3: Backend API
├── Build backend API
├── Implement all controller methods
├── Add authentication/authorization
├── Add payment processing

Phase 4: Production
├── Add comprehensive tests
├── Security audit
├── Performance optimization
└── Deploy to production
```

---

## 🔐 Security Notes

### Current (Development)
- ✅ Structured for security
- ⚠️ Mock authentication (no real validation)
- ⚠️ No HTTPS (development only)
- ⚠️ Passwords not hashed

### When Building Backend
- [ ] Implement password hashing (bcrypt)
- [ ] Use JWT tokens for sessions
- [ ] Add HTTPS/SSL
- [ ] Validate all inputs server-side
- [ ] Implement CORS properly
- [ ] Add rate limiting
- [ ] SQL injection prevention
- [ ] CSRF protection

---

## 📊 File Statistics

| Metric | Value |
|--------|-------|
| Total Controllers | 4 |
| Controller Methods | 20+ |
| Data Records (Products) | 19 |
| Pages | 9 |
| Components | 15+ |
| Documentation Files | 5 |
| Configuration Items | 50+ |

---

## 🎯 Success Criteria

| Goal | Status | Notes |
|------|--------|-------|
| Single source of truth | ✅ Done | Controllers are the source |
| Easy backend switch | ✅ Done | Toggle `USE_MOCK_DATA` |
| Admin-friendly | ✅ Done | Same controllers for admin |
| Well-documented | ✅ Done | 5 markdown files |
| Clean code | ✅ Done | Separation of concerns |
| Scalable | ✅ Done | Easy to add new features |

---

## 💼 For Internship

This project demonstrates:
- ✅ Clean architecture principles
- ✅ API design and abstraction
- ✅ React state management
- ✅ Component decomposition
- ✅ Configuration management
- ✅ Technical documentation
- ✅ Scalable project structure
- ✅ Integration-ready design

---

## 🚀 Ready to Start

1. **Read:** [QUICKSTART.md](./QUICKSTART.md)
2. **Setup:** `npm install && npm run dev`
3. **Explore:** Look at `src/api/` structure
4. **Build:** Admin panel or features
5. **Integrate:** Real backend when ready

---

## 📞 Quick Reference

| Need | File | Command |
|------|------|---------|
| See all APIs | [src/api/API_DOCS.md](./src/api/API_DOCS.md) | Read it |
| Change config | [src/api/constants.js](./src/api/constants.js) | Edit it |
| View products | [src/api/data/products.js](./src/api/data/products.js) | Edit it |
| Start dev | Terminal | `npm run dev` |
| Build prod | Terminal | `npm run build` |
| Understand design | [ARCHITECTURE.md](./ARCHITECTURE.md) | Read it |
| Understand structure | [README.md](./README.md) | Read it |

---

**You're all set! The platform is ready for admin panel development and backend integration.** 🎉
