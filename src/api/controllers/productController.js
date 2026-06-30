// Product Controller - Single source of truth for all product data
// When admin panel is added, this will fetch from backend instead

import { PRODUCTS, persistProducts } from '../../data/products.js';
import { API_CONFIG } from '../constants.js';
import { supabase } from '../supabaseClient.js';

export const productController = {
  // Get all products
  getAllProducts: async () => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('products').select('*');
      if (error) throw new Error(error.message);
      
      // Auto-seed Supabase on first run if it is empty!
      if (data.length === 0 && PRODUCTS.length > 0) {
        console.log('Seeding Supabase with mock products...');
        const { error: insertError } = await supabase.from('products').insert(PRODUCTS);
        if (insertError) console.error('Failed to seed products:', insertError.message);
        return [...PRODUCTS];
      }
      return data;
    }
    return Promise.resolve([...PRODUCTS]);
  },

  // Get product by ID
  getProductById: async (id) => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('products').select('*').eq('id', id).single();
      if (error) throw new Error(error.message);
      return data;
    }
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) {
      return Promise.reject(new Error(`Product not found: ${id}`));
    }
    return Promise.resolve(product);
  },

  // Get products by category
  getProductsByCategory: async (category) => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('products').select('*').eq('category', category);
      if (error) throw new Error(error.message);
      return data;
    }
    const filtered = PRODUCTS.filter(p => p.category === category);
    return Promise.resolve(filtered);
  },

  // Get configurable products (workstations, laptops)
  getConfigurableProducts: async () => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('products').select('*').eq('isConfigurable', true);
      if (error) throw new Error(error.message);
      return data;
    }
    const filtered = PRODUCTS.filter(p => p.isConfigurable === true);
    return Promise.resolve(filtered);
  },

  // Get accessories (non-configurable items)
  getAccessories: async () => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('products').select('*').eq('isConfigurable', false);
      if (error) throw new Error(error.message);
      return data;
    }
    const filtered = PRODUCTS.filter(p => p.isConfigurable === false);
    return Promise.resolve(filtered);
  },

  // Search products by name
  searchProducts: async (query) => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('products').select('*').ilike('name', `%${query}%`);
      if (error) throw new Error(error.message);
      return data;
    }
    const results = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(query.toLowerCase())
    );
    return Promise.resolve(results);
  },

  // Get featured/trending products (marked for display)
  getFeaturedProducts: async () => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('products').select('*').limit(6);
      if (error) throw new Error(error.message);
      return data;
    }
    return Promise.resolve(PRODUCTS.slice(0, 6));
  },

  // Create a new product
  createProduct: async (productData) => {
    // Validation
    if (!productData.name || !productData.price || !productData.category) {
      return Promise.reject(new Error('Name, price, and category are required'));
    }

    if (productData.price <= 0) {
      return Promise.reject(new Error('Price must be greater than 0'));
    }

    const newProduct = {
      id: `prod-${Date.now()}`,
      name: productData.name,
      price: parseFloat(productData.price),
      category: productData.category,
      isConfigurable: productData.isConfigurable || false,
      description: productData.description || '',
      imageUrl: productData.imageUrl || 'https://via.placeholder.com/300x300?text=Product',
      createdAt: new Date().toISOString()
    };

    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('products').insert([newProduct]).select();
      if (error) throw new Error(error.message);
      return data[0];
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Add to products array
    PRODUCTS.push(newProduct);

    // Persist to localStorage (shared with the storefront)
    persistProducts();

    return Promise.resolve(newProduct);
  },

  // Update existing product
  updateProduct: async (id, productData) => {
    // Validation
    if (!id) {
      return Promise.reject(new Error('Product ID is required'));
    }

    if (productData.price && productData.price <= 0) {
      return Promise.reject(new Error('Price must be greater than 0'));
    }

    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase
        .from('products')
        .update(productData)
        .eq('id', id)
        .select();
      if (error) throw new Error(error.message);
      return data[0];
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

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
    // Validation
    if (!id) {
      return Promise.reject(new Error('Product ID is required'));
    }

    if (!API_CONFIG.USE_MOCK_DATA) {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw new Error(error.message);
      return { success: true };
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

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
