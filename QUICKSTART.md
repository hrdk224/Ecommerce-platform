# Quick Start Guide

## Project Setup

This is the **CORE Tech Ecommerce Platform** - a modern React ecommerce store with a clean, centralized architecture ready for backend integration.

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

App runs on `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

---

## 📚 Key Files to Know

### Architecture
- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - How the project is structured and why
- **[README.md](./README.md)** - Project overview and features

### API Documentation
- **[src/api/API_DOCS.md](./src/api/API_DOCS.md)** - Complete API reference with examples
- **[src/api/constants.js](./src/api/constants.js)** - All configurable values
- **[src/api/controllers/](./src/api/controllers/)** - Business logic (single source of truth)

---

## 🎯 Common Tasks

### Get All Products

```javascript
import { productController } from '@/api';

const products = await productController.getAllProducts();
```

### Search Products

```javascript
import { productController } from '@/api';

const results = await productController.searchProducts('CORE');
```

### Add Item to Cart

```javascript
import { cartController } from '@/api';
import { useCart } from '@/context/CartContext';

const { addToCart } = useCart();
const item = cartController.addToCart(product);
addToCart(item);
```

### Handle Login

```javascript
import { authController } from '@/api';
import { useAuth } from '@/context/AuthContext';

const { login } = useAuth();
const result = await login(email, password);
if (result.success) {
  // User is logged in
}
```

### Calculate Cart Total

```javascript
import { cartController } from '@/api';

const summary = cartController.getCartSummary(cartItems);
console.log(summary.total); // Full total with tax
```

### Create Order

```javascript
import { orderController } from '@/api';

const order = await orderController.createOrder({
  items: cartItems,
  total: 2500.50,
  shippingAddress: {...},
  userEmail: 'user@example.com'
});
```

---

## 🏗️ Project Structure

```
src/
├── api/                    # 👈 All business logic here
│   ├── controllers/        # Product, Auth, Order, Cart logic
│   ├── data/              # Mock products database
│   ├── constants.js       # Configuration & settings
│   └── API_DOCS.md        # API reference
│
├── components/            # React UI components
├── pages/                 # Page components
├── context/               # State management (Auth, Cart)
└── App.jsx               # Main app & routing
```

---

## ⚙️ Configuration

Edit `src/api/constants.js` to change:

- **Base URL**: Where the backend API is located
- **Tax Rate**: Current is 8%
- **Shipping**: Currently free
- **Product Categories**: Available categories
- **Mock Data Toggle**: `USE_MOCK_DATA: true/false`

---

## 🔄 Switching to Real Backend

When you build the backend:

### Step 1: Update Base URL

```javascript
// src/api/constants.js
export const API_CONFIG = {
  BASE_URL: 'https://your-api.com/api',
  USE_MOCK_DATA: false  // ← Toggle this
};
```

### Step 2: Create Backend Service

Create `src/api/services/backend.js` with real API calls.

### Step 3: Update Controllers

Each controller checks `USE_MOCK_DATA`:
- If `true` → Uses mock data
- If `false` → Uses real API

**That's it!** All components work with real backend automatically.

---

## 📝 What's Currently Dummy

- ✅ Products (stored in `src/api/data/products.js`)
- ✅ Authentication (accepts any email/password)
- ✅ Orders (saves to localStorage)
- ✅ User data (saves to localStorage)

---

## 🚨 Important Notes

### For Developers
1. Always call **controllers** from components, not localStorage
2. Controllers are the **single source of truth**
3. Easy to test each controller independently
4. Easy to replace with real API later

### For Backend Integration
1. Create backend service layer in `src/api/services/`
2. Update controllers to use backend when `USE_MOCK_DATA: false`
3. No component changes needed!
4. Entire app switches with one config change

---

## 📚 Further Reading

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Deep dive into project structure
- [README.md](./README.md) - Full feature list
- [src/api/API_DOCS.md](./src/api/API_DOCS.md) - Complete API reference

---

## 🤔 Common Questions

### Q: Where do I add a new product?
**A:** Edit `src/api/data/products.js`. When backend is ready, products come from API.

### Q: Where do I change the tax rate?
**A:** Edit `TAX_CONFIG.DEFAULT_RATE` in `src/api/constants.js`.

### Q: How do I add a new API endpoint?
**A:** 
1. Create method in appropriate controller (`src/api/controllers/`)
2. Export from `src/api/index.js`
3. Use in components

### Q: How do I test an endpoint?
**A:** Call the controller directly:
```javascript
const products = await productController.getAllProducts();
console.log(products);
```

### Q: Can I use different storage backend?
**A:** Yes! Contexts handle storage, just update how they persist data.

---

## 🎨 Tech Stack

- React 19.2.6
- Vite 8
- Tailwind CSS 4.3.1
- React Router 7.18.0
- Material Symbols Icons

---

## ✅ Next Steps

1. Read [ARCHITECTURE.md](./ARCHITECTURE.md) to understand the design
2. Check [src/api/API_DOCS.md](./src/api/API_DOCS.md) for API reference
3. Explore the `src/api/controllers/` to see how business logic is organized
4. Start building features using the controllers!

---

## 💡 Pro Tips

1. **Always use controllers** for business logic
2. **Check constants.js** before hardcoding values
3. **Mock data is in src/api/data/** - easy to update
4. **All errors have descriptive messages** - catch and display them
5. **Contexts provide global state** - use them for auth and cart

---

**Happy coding! 🚀**

Questions? Check [ARCHITECTURE.md](./ARCHITECTURE.md) or [src/api/API_DOCS.md](./src/api/API_DOCS.md).
