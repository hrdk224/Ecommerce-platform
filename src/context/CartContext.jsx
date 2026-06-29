import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartController } from '../api/index.js';
import { CART_CONFIG } from '../api/constants.js';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem(CART_CONFIG.STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(CART_CONFIG.STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    try {
      const cartItem = cartController.addToCart(item);
      setCartItems((prevItems) => {
        const isCustom = item.type === 'workstation' || item.type === 'laptop';

        // Check for existing identical item
        const existingItemIndex = prevItems.findIndex((i) => {
          if (i.id === item.id) return true;
          if (isCustom && i.name === item.name) {
            return JSON.stringify(i.specs) === JSON.stringify(item.specs);
          }
          return false;
        });

        // If item already exists, increase quantity
        if (existingItemIndex > -1) {
          const newItems = [...prevItems];
          newItems[existingItemIndex].quantity += cartItem.quantity;
          return newItems;
        }

        return [...prevItems, cartItem];
      });
    } catch (error) {
      console.error('Failed to add item to cart:', error.message);
    }
  };

  const removeFromCart = (id) => {
    setCartItems((prevItems) => cartController.removeFromCart(prevItems, id));
  };

  const updateQuantity = (id, quantity) => {
    setCartItems((prevItems) => cartController.updateQuantity(prevItems, id, quantity));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartSummary = cartController.getCartSummary(cartItems);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount: cartSummary.itemCount,
        cartSubtotal: cartSummary.subtotal,
        cartSummary,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
