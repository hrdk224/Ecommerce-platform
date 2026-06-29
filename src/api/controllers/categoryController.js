// Category Controller - Manage product categories
// Single source of truth for category data

import { PRODUCT_CATEGORIES } from '../constants.js';

// Mock categories database
let CATEGORIES = [
  {
    id: 'laptops',
    name: 'Laptops',
    key: PRODUCT_CATEGORIES.LAPTOPS,
    description: 'Modular and configurable laptops',
    productCount: 0
  },
  {
    id: 'workstations',
    name: 'Workstations',
    key: PRODUCT_CATEGORIES.WORKSTATIONS,
    description: 'High-performance workstations and chassis',
    productCount: 0
  },
  {
    id: 'accessories',
    name: 'Accessories',
    key: PRODUCT_CATEGORIES.ACCESSORIES,
    description: 'Cooling fans, mice, and other accessories',
    productCount: 0
  },
  {
    id: 'keyboards',
    name: 'Keyboards',
    key: PRODUCT_CATEGORIES.KEYBOARDS,
    description: 'Mechanical and custom keyboards',
    productCount: 0
  },
  {
    id: 'displays',
    name: 'Displays',
    key: PRODUCT_CATEGORIES.DISPLAYS,
    description: 'Monitors and display systems',
    productCount: 0
  },
  {
    id: 'apparel',
    name: 'Apparel',
    key: PRODUCT_CATEGORIES.APPAREL,
    description: 'T-shirts, hoodies, and branded clothing',
    productCount: 0
  }
];

export const categoryController = {
  // Get all categories
  getAllCategories: async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return Promise.resolve(CATEGORIES);
  },

  // Get category by ID
  getCategoryById: async (id) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 200));

    if (!id) {
      return Promise.reject(new Error('Category ID is required'));
    }

    const category = CATEGORIES.find(c => c.id === id);
    if (!category) {
      return Promise.reject(new Error(`Category not found: ${id}`));
    }

    return Promise.resolve(category);
  },

  // Create new category
  createCategory: async (categoryData) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Validation
    if (!categoryData.name || !categoryData.key) {
      return Promise.reject(new Error('Name and key are required'));
    }

    // Check if key already exists
    if (CATEGORIES.some(c => c.key === categoryData.key)) {
      return Promise.reject(new Error(`Category key "${categoryData.key}" already exists`));
    }

    // Create new category
    const newCategory = {
      id: `cat-${Date.now()}`,
      name: categoryData.name,
      key: categoryData.key,
      description: categoryData.description || '',
      productCount: 0,
      createdAt: new Date().toISOString()
    };

    // Add to categories array
    CATEGORIES.push(newCategory);

    // Persist to localStorage
    localStorage.setItem('admin_categories', JSON.stringify(CATEGORIES));

    return Promise.resolve(newCategory);
  },

  // Update category
  updateCategory: async (id, categoryData) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Validation
    if (!id) {
      return Promise.reject(new Error('Category ID is required'));
    }

    // Find category
    const categoryIndex = CATEGORIES.findIndex(c => c.id === id);
    if (categoryIndex === -1) {
      return Promise.reject(new Error(`Category not found: ${id}`));
    }

    // Check if new key already exists (excluding current category)
    if (categoryData.key && categoryData.key !== CATEGORIES[categoryIndex].key) {
      if (CATEGORIES.some((c, idx) => idx !== categoryIndex && c.key === categoryData.key)) {
        return Promise.reject(new Error(`Category key "${categoryData.key}" already exists`));
      }
    }

    // Update category
    const updatedCategory = {
      ...CATEGORIES[categoryIndex],
      ...categoryData,
      id: CATEGORIES[categoryIndex].id, // Don't allow ID change
      createdAt: CATEGORIES[categoryIndex].createdAt // Don't allow createdAt change
    };

    CATEGORIES[categoryIndex] = updatedCategory;

    // Persist to localStorage
    localStorage.setItem('admin_categories', JSON.stringify(CATEGORIES));

    return Promise.resolve(updatedCategory);
  },

  // Delete category
  deleteCategory: async (id) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Validation
    if (!id) {
      return Promise.reject(new Error('Category ID is required'));
    }

    // Find category
    const categoryIndex = CATEGORIES.findIndex(c => c.id === id);
    if (categoryIndex === -1) {
      return Promise.reject(new Error(`Category not found: ${id}`));
    }

    // Don't allow deletion of default categories
    const defaultCategoryIds = ['laptops', 'workstations', 'accessories', 'keyboards', 'displays', 'apparel'];
    if (defaultCategoryIds.includes(id)) {
      return Promise.reject(new Error('Cannot delete default categories'));
    }

    // Remove category
    const deletedCategory = CATEGORIES[categoryIndex];
    CATEGORIES.splice(categoryIndex, 1);

    // Persist to localStorage
    localStorage.setItem('admin_categories', JSON.stringify(CATEGORIES));

    return Promise.resolve({
      success: true,
      deletedCategory: deletedCategory
    });
  }
};
