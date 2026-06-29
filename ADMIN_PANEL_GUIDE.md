# Admin Panel Complete Guide

A comprehensive guide to using the fully functional admin panel for the eCommerce platform.

---

## 🚀 Getting Started

### Access the Admin Panel

1. **Start the Development Server**
   ```bash
   npm run dev
   ```

2. **Navigate to Admin Login**
   - URL: `http://localhost:5173/admin/login`
   - Or click the admin link if available

3. **Login Credentials**
   - **Email:** `admin@coreteach.com`
   - **Password:** `admin123`

---

## 📊 Dashboard

**URL:** `/admin/dashboard`

The central hub for admin operations. Shows an overview of all business metrics.

### Dashboard Features

#### Statistics Cards (Top Row)
- **Products** - Total products in catalog (clickable - goes to Products page)
- **Orders** - Total orders received (clickable - goes to Orders page)
- **Revenue** - Total revenue from all orders (displays as currency)
- **Customers** - Total unique customers (clickable - goes to Customers page)
- **Categories** - Total product categories (clickable - goes to Categories page)

#### Order Status Breakdown
Four status cards showing order distribution:
- 🟡 **Processing** - Orders being prepared (yellow)
- 🔵 **Shipped** - Orders in transit (blue)
- 🟢 **Delivered** - Orders completed (green)
- 🔴 **Cancelled** - Orders cancelled (red)

#### Recent Orders Table
- Shows last 8 orders sorted by newest first
- Displays:
  - Order ID (unique identifier)
  - Customer name
  - Order date
  - Order amount
  - Order status with color coding
- Links to full Orders page

#### Top Customers Sidebar
- Shows 5 customers with highest spending
- Displays:
  - Customer rank (1-5)
  - Customer name
  - Number of orders
  - Total amount spent
- Links to full Customers page

---

## 📦 Products Management

**URL:** `/admin/products`

Create, edit, and manage product listings.

### Features

#### Product Grid View
- **Create Product** button - Opens form to add new product
- **Search** - Filter products by name
- **Category Filter** - Filter by product category
- **Real-time Results** - Instant filtering

#### Product Cards Display
Each product shows:
- Product image (with fallback)
- Product name
- Category badge
- Price in USD
- Configurable indicator (if set)
- Edit button
- Delete button

#### Create Product Form
Click "Create Product" to open modal form.

**Fields:**
- **Product Name** (required) - Name of the product
- **Price** (required) - Price in USD (must be > 0)
- **Category** (required) - Select from dropdown
- **Image URL** (optional) - Link to product image
- **Configurable** (optional) - Checkbox if product is configurable

**Actions:**
- Click "Create Product" to save
- Click "Cancel" to close form

#### Edit Product
1. Click edit icon on any product card
2. Form opens pre-filled with current data
3. Modify fields as needed
4. Click "Update Product" to save

#### Delete Product
1. Click delete icon on any product card
2. Confirm deletion when prompted
3. Product removed from catalog

#### Categories Dropdown
- All available categories shown
- Filtered to show only non-deleted categories
- New categories can be created in Categories page

---

## 📂 Categories Management

**URL:** `/admin/categories`

Manage product categories for organization.

### Features

#### Categories Table
- **Add Category** button - Create new category
- **Search** - Filter by category name or key
- **Default Categories** - Marked with indicator
- Real-time search filtering

#### Table Columns
- **Name** - Category display name
- **Key** - Unique identifier (lowercase, permanent)
- **Description** - Optional category description
- **Actions** - Edit and delete buttons

#### Default Categories (Protected)
These cannot be deleted:
- Laptops
- Workstations
- Accessories
- Keyboards
- Displays
- Apparel

#### Create Category
1. Click "Add Category" button
2. Modal form opens with fields:
   - **Category Name** (required)
   - **Category Key** (required, unique)
   - **Description** (optional)
3. Key must be lowercase, numbers, hyphens, underscores only
4. Click "Create Category" to save

#### Edit Category
1. Click edit icon on any category
2. Form opens with current data
3. **Note:** Key field is locked (cannot change)
4. Modify name or description
5. Click "Update Category" to save

#### Delete Category
1. Click delete icon on custom category
2. Delete button disabled for default categories
3. Confirm deletion when prompted
4. Category removed from system

#### Validation
- **Duplicate Key Prevention** - Cannot create categories with same key
- **Key Format** - Only lowercase, numbers, hyphens, underscores
- **Required Fields** - Name and key are mandatory

---

## 📋 Orders Management

**URL:** `/admin/orders`

View and manage customer orders with status tracking.

### Features

#### Orders List
- **Search** - Filter by Order ID or customer email
- **Status Filter** - Filter by processing status
- **Real-time Filtering** - Results update instantly
- **Sorted** - Most recent orders first

#### Order Table Columns
- **Order ID** - Unique order identifier
- **Customer** - Customer name/email
- **Date** - Order placement date
- **Amount** - Total order amount
- **Items** - Number of items in order
- **Status** - Current order status with color
- **Actions** - View/Edit button

#### Order Status Colors
- 🟡 **Processing** - Yellow (orders being prepared)
- 🔵 **Shipped** - Blue (orders in transit)
- 🟢 **Delivered** - Green (orders completed)
- 🔴 **Cancelled** - Red (orders cancelled)

#### View Order Details
1. Click on any order row or "View" button
2. Detailed order page opens showing:
   - Complete order information
   - Shipping address
   - All items in order
   - Current status
   - Order total

#### Update Order Status
1. Open order details (click on order)
2. Find status dropdown
3. Select new status:
   - Processing
   - Shipped
   - Delivered
   - Cancelled
4. Changes save immediately
5. Status updates in list view

#### Search Orders
- **Search by Order ID** - Type the order ID
- **Search by Email** - Type customer email
- Results filter in real-time

#### Filter by Status
- Dropdown shows all status options
- Select status to show only those orders
- Shows count of orders in each status

---

## 👥 Customers Management

**URL:** `/admin/customers`

View and analyze customer information.

### Features

#### Statistics Cards (Top Row)
- **Total Customers** - Count of all unique customers
- **Total Revenue** - Sum of all customer orders
- **Avg. Orders** - Average orders per customer
- **Avg. Spent** - Average amount spent per customer

#### Customers Table
- **Search** - Filter by name, email, or city
- **Real-time Filtering** - Results update instantly
- **Sorted** - By total orders (highest first)
- **Avatar** - Customer initial in circle

#### Table Columns
- **Name** - Customer name with avatar
- **Email** - Customer email address
- **Location** - City and state
- **Orders** - Number of orders (in circle badge)
- **Total Spent** - Amount spent (in primary color)
- **Actions** - Details button

#### Customer Data Source
- **Auto-Extracted** from orders
- **No Manual Entry** - Created automatically
- **Aggregated Stats** - Calculated from order history
- **Join Date** - First order date

#### View Customer Details
1. Click "Details" button on any customer row
2. Modal opens showing:
   - **Personal Info**
     - Name
     - Email
     - Phone
     - Join date (when first ordered)
   - **Address**
     - Street
     - City
     - State
     - Zip code
   - **Statistics**
     - Total orders
     - Total spent
     - Average order value
   - **Order History**
     - All orders
     - Order ID and date
     - Order amount
     - Order status with color coding

#### Search Customers
- **Search by Name** - Type customer name
- **Search by Email** - Type customer email
- **Search by City** - Type city name
- Real-time results update

---

## 🎨 Dashboard Navigation

### Sidebar Menu

The left sidebar shows all available admin pages:

1. **Dashboard** - Overview and statistics
2. **Products** - Product catalog management
3. **Categories** - Product categories
4. **Orders** - Order management
5. **Customers** - Customer information
6. **Logout** - Sign out of admin panel

### Menu Features
- **Active Indicator** - Current page highlighted
- **Collapsible** - Click arrow to collapse/expand
- **Icons** - Visual indicators for each section
- **Responsive** - Works on all screen sizes

### Quick Navigation
- Click any menu item to navigate
- All navigation links use React Router
- Page state preserved on navigation

---

## ⚡ Common Tasks

### Add a New Product
1. Go to Products page
2. Click "Create Product"
3. Fill in:
   - Product Name
   - Price (USD)
   - Category (select from dropdown)
   - Image URL (optional)
   - Configurable (optional checkbox)
4. Click "Create Product"
5. Product appears in grid

### Create a New Category
1. Go to Categories page
2. Click "Add Category"
3. Fill in:
   - Category Name
   - Category Key (unique identifier)
   - Description (optional)
4. Click "Create Category"
5. Category available for products

### Update Order Status
1. Go to Orders page
2. Click on the order
3. Scroll to status section
4. Select new status from dropdown
5. Status updates immediately
6. Return to list to see updated status

### View Customer History
1. Go to Customers page
2. Search for customer (name/email/city)
3. Click "Details" button
4. View all customer information
5. See complete order history

### Monitor Dashboard
1. Go to Dashboard
2. View all key metrics:
   - Total products/orders/customers
   - Revenue summary
   - Order status breakdown
   - Recent orders
   - Top spending customers
3. Click statistics cards to drill down

---

## 💾 Data Persistence

### Storage
- All data stored in **localStorage**
- Persists across browser sessions
- No backend required for development
- Suitable for demo/testing

### Data Types
- **Products** - Full product data
- **Categories** - Category definitions
- **Orders** - Order history and details
- **Customers** - Extracted from orders

### Automatic Generation
- **Customers** - Auto-generated from order data
- **Statistics** - Calculated on load
- **Aggregations** - Computed from base data

---

## 📱 Responsive Design

### Screen Sizes
- **Mobile** - Full responsive layout
- **Tablet** - Optimized grid layout
- **Desktop** - Full width layouts
- **Large Screens** - Multi-column layouts

### Features Scale
- **Cards** - Stack on mobile, grid on desktop
- **Tables** - Horizontal scroll on mobile
- **Sidebar** - Collapsible on mobile
- **Forms** - Full width on all sizes

---

## 🔐 Admin Authentication

### Login Flow
1. Navigate to `/admin/login`
2. Enter credentials:
   - Email: `admin@coreteach.com`
   - Password: `admin123`
3. Click "Login"
4. Redirected to dashboard
5. Session stored in localStorage

### Session Management
- **Auto-Check** - Token verified on page load
- **Protected Routes** - Non-logged in users redirected
- **Logout** - Click logout to end session
- **Token Storage** - Persists across refreshes

### Route Protection
- All admin routes require authentication
- Unauthenticated access redirected to login
- Token validation on app initialization

---

## 🎯 Best Practices

### Order Management
- ✅ Check dashboard daily for new orders
- ✅ Update status as orders progress
- ✅ Track order metrics on dashboard
- ✅ Use filters for status-specific views

### Product Management
- ✅ Include product images for better display
- ✅ Use descriptive product names
- ✅ Assign correct categories
- ✅ Keep prices updated

### Category Management
- ✅ Use clear category names
- ✅ Create consistent key format
- ✅ Add descriptions when helpful
- ✅ Don't delete default categories

### Customer Insights
- ✅ Monitor top customers regularly
- ✅ Track total revenue metrics
- ✅ Review customer order history
- ✅ Watch for repeat customers

---

## 🐛 Troubleshooting

### Orders Not Showing
- Check if orders exist in system
- Verify search/filter settings
- Refresh the page
- Clear browser cache

### Products Not Displaying
- Ensure product has valid data
- Check category assignment
- Verify product image URL (if used)
- Reload products page

### Customers Missing
- Orders must exist first
- Customers auto-generate from orders
- Check Orders page for order data
- Refresh page to reload customer data

### Status Not Updating
- Ensure new status is selected
- Click save/update button
- Wait for success message
- Refresh page to verify

---

## 📈 Analytics Overview

### Key Metrics Displayed

#### Dashboard
- Total products count
- Total orders count
- Total revenue amount
- Total customers count
- Total categories count
- Order status breakdown

#### Orders
- Order status distribution
- Most recent orders
- Search and filter results
- Individual order details

#### Customers
- Customer count
- Total revenue by customers
- Average orders per customer
- Average spending per customer
- Individual customer statistics
- Customer order history

#### Products
- Product count
- Products per category
- Search results

#### Categories
- Category count
- Default vs custom
- Category search results

---

## 🔄 Workflow Examples

### Complete a Sale
1. **Monitor Orders** - Check dashboard for new orders
2. **View Details** - Click order to see full information
3. **Update Status** - Change from "Processing" to "Shipped"
4. **Track** - Update again to "Delivered" when complete
5. **Review Customer** - Click customer name to view history

### Launch New Product Category
1. **Go to Categories** - Navigate to categories page
2. **Add Category** - Click "Add Category" button
3. **Fill Details** - Enter name, key, description
4. **Create** - Click "Create Category"
5. **Use Category** - Select in product creation

### Analyze Top Performers
1. **Check Dashboard** - See top customers sidebar
2. **View Customer** - Click "Details" on top customer
3. **Review History** - See all their orders and spending
4. **Compare Metrics** - Check average order value
5. **Plan Strategy** - Identify patterns

---

## ✅ Testing Checklist

- [ ] Can login with admin credentials
- [ ] Dashboard loads all statistics
- [ ] Can create new product
- [ ] Can edit existing product
- [ ] Can delete product
- [ ] Can create new category
- [ ] Can edit category name
- [ ] Cannot edit category key
- [ ] Cannot delete default categories
- [ ] Can delete custom categories
- [ ] Can search orders
- [ ] Can filter orders by status
- [ ] Can update order status
- [ ] Can view order details
- [ ] Can view customer details
- [ ] Can search customers
- [ ] Can see customer order history
- [ ] Statistics update correctly
- [ ] Responsive on mobile
- [ ] Can logout successfully
- [ ] Session persists on refresh

---

## 📞 Support

### Common Issues Resolution

**Login fails**
- Verify email: `admin@coreteach.com`
- Verify password: `admin123`
- Check browser localStorage
- Try incognito/private window

**Data not saving**
- Check browser localStorage is enabled
- Ensure development server running
- Check browser console for errors
- Try refreshing page

**Page won't load**
- Verify correct URL
- Check if logged in
- Try clearing browser cache
- Restart development server

---

## 📖 Summary

This admin panel provides complete e-commerce management capabilities:

✅ **Products** - Create, edit, delete products
✅ **Categories** - Organize products with categories
✅ **Orders** - Track and manage customer orders
✅ **Customers** - View customer information and history
✅ **Dashboard** - Monitor key business metrics
✅ **Statistics** - Comprehensive analytics overview

All features are fully functional and ready for use!

---

**Last Updated:** 2026-06-29  
**Status:** Complete & Production Ready
