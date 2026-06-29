import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AdminProvider } from './admin/context/AdminContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Workstations from './pages/Workstations';
import Laptops from './pages/Laptops';
import Ecosystem from './pages/Ecosystem';
import ShopAll from './pages/ShopAll';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import ProductDetails from './pages/ProductDetails';
import OrderSuccess from './pages/OrderSuccess';
import AuthModal from './components/ui/AuthModal';
import GetStartedModal from './components/ui/GetStartedModal';
// Admin imports
import AdminLayout from './admin/components/AdminLayout';
import { ProtectedAdminRoute } from './admin/components/ProtectedAdminRoute';
import AdminLogin from './admin/pages/AdminLogin';
import AdminDashboard from './admin/pages/AdminDashboard';
import Orders from './admin/pages/Orders';
import OrderDetails from './admin/pages/OrderDetails';
import Products from './admin/pages/Products';
import Categories from './admin/pages/Categories';
import Customers from './admin/pages/Customers';

const AppContent = () => {
  const { isGetStartedOpen, setIsGetStartedOpen, getStartedStep, setGetStartedStep } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-background">
      <Navbar onOpenGetStarted={() => {
        setGetStartedStep(1);
        setIsGetStartedOpen(true);
      }} />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/workstations" element={<Workstations />} />
          <Route path="/laptops" element={<Laptops />} />
          <Route path="/ecosystem" element={<Ecosystem />} />
          <Route path="/shop" element={<ShopAll />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/order-success/:orderId" element={<OrderSuccess />} />
        </Routes>
      </main>

      <Footer />

      {/* Global Overlays */}
      <AuthModal />
      <GetStartedModal 
        isOpen={isGetStartedOpen} 
        onClose={() => setIsGetStartedOpen(false)} 
        initialStep={getStartedStep}
      />
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AdminProvider>
        <AuthProvider>
          <CartProvider>
            <Routes>
              {/* Admin Routes */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin/*"
                element={
                  <ProtectedAdminRoute>
                    <AdminLayout />
                  </ProtectedAdminRoute>
                }
              >
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="products" element={<Products />} />
                <Route path="categories" element={<Categories />} />
                <Route path="orders" element={<Orders />} />
                <Route path="orders/:orderId" element={<OrderDetails />} />
                <Route path="customers" element={<Customers />} />
                {/* Other admin routes will be added here */}
              </Route>

              {/* Frontend Routes */}
              <Route path="*" element={<AppContent />} />
            </Routes>
          </CartProvider>
        </AuthProvider>
      </AdminProvider>
    </Router>
  );
};

export default App;
