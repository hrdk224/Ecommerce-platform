// Product Controller - Single source of truth for all product data
// When admin panel is added, this will fetch from backend instead

import { PRODUCTS, persistProducts } from '../../data/products.js';

export const productController = {
  // Get all products
  getAllProducts: () => {
    return Promise.resolve([...PRODUCTS]);
  },

  // Get product by ID
  getProductById: (id) => {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) {
      return Promise.reject(new Error(`Product not found: ${id}`));
    }
    return Promise.resolve(product);
  },

  // Get products by category
  getProductsByCategory: (category) => {
    const filtered = PRODUCTS.filter(p => p.category === category);
    return Promise.resolve(filtered);
  },

  // Get configurable products (workstations, laptops)
  getConfigurableProducts: () => {
    const filtered = PRODUCTS.filter(p => p.isConfigurable === true);
    return Promise.resolve(filtered);
  },

  // Get accessories (non-configurable items)
  getAccessories: () => {
    const filtered = PRODUCTS.filter(p => p.isConfigurable === false);
    return Promise.resolve(filtered);
  },

  // Search products by name
  searchProducts: (query) => {
    const results = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );
    return Promise.resolve(results);
  },

  // Get featured/trending products (marked for display)
  getFeaturedProducts: () => {
    // Could add a 'featured' flag to products later
    return Promise.resolve(PRODUCTS.slice(0, 6));
  },

  // Create a new product
  createProduct: async (productData) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Validation
    if (!productData.name || !productData.price || !productData.category) {
      return Promise.reject(new Error('Name, price, and category are required'));
    }

    if (productData.price <= 0) {
      return Promise.reject(new Error('Price must be greater than 0'));
    }

    // Create new product
    const newProduct = {
      id: `prod-${Date.now()}`,
      name: productData.name,
      price: parseFloat(productData.price),
      category: productData.category,
      isConfigurable: productData.isConfigurable || false,
      imageUrl: productData.imageUrl || 'https://via.placeholder.com/300x300?text=Product',
      createdAt: new Date().toISOString()
    };

    // Add to products array
    PRODUCTS.push(newProduct);

    // Persist to localStorage (shared with the storefront)
    persistProducts();

    return Promise.resolve(newProduct);
  },

  // Update existing product
  updateProduct: async (id, productData) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Validation
    if (!id) {
      return Promise.reject(new Error('Product ID is required'));
    }

    if (productData.price && productData.price <= 0) {
      return Promise.reject(new Error('Price must be greater than 0'));
    }

    // Find product
    const productIndex = PRODUCTS.findIndex(p => p.id === id);
    if (productIndex === -1) {
      return Promise.reject(new Error(`Product not found: ${id}`));
    }

    // Update product
    const updatedProduct = {
      ...PRODUCTS[productIndex],
      ...productData,
      id: PRODUCTS[productIndex].id, // Don't allow ID change
      createdAt: PRODUCTS[productIndex].createdAt // Don't allow createdAt change
    };

    PRODUCTS[productIndex] = updatedProduct;

    // Persist to localStorage (shared with the storefront)
    persistProducts();

    return Promise.resolve(updatedProduct);
  },

  // Delete product
  deleteProduct: async (id) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Validation
    if (!id) {
      return Promise.reject(new Error('Product ID is required'));
    }

    // Find product
    const productIndex = PRODUCTS.findIndex(p => p.id === id);
    if (productIndex === -1) {
      return Promise.reject(new Error(`Product not found: ${id}`));
    }

    // Remove product
    const deletedProduct = PRODUCTS[productIndex];
    PRODUCTS.splice(productIndex, 1);

    // Persist to localStorage (shared with the storefront)
    persistProducts();

    return Promise.resolve({
      success: true,
      deletedProduct: deletedProduct
    });
  }
};
