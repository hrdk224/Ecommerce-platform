import React, { useState, useEffect } from 'react';
import { PRODUCT_CATEGORIES } from '../../api/constants.js';

export default function ProductForm({ product = null, onSubmit, onCancel, isLoading = false }) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'laptops',
    isConfigurable: false,
    description: '',
    imageUrl: ''
  });
  const [errors, setErrors] = useState({});

  // Initialize form with product data if editing
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        price: product.price || '',
        category: product.category || 'laptops',
        isConfigurable: product.isConfigurable || false,
        description: product.description || '',
        imageUrl: product.imageUrl || ''
      });
    }
  }, [product]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (parseFloat(formData.price) <= 0) {
      newErrors.price = 'Price must be greater than 0';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface-container rounded-lg border border-outline-variant/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-surface-container border-b border-outline-variant/20 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-on-surface">
            {product ? 'Edit Product' : 'Create New Product'}
          </h2>
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="p-2 hover:bg-surface-container-highest rounded-lg transition-colors disabled:opacity-50"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="E.g., CORE MODULAR LAPTOP"
              disabled={isLoading}
              className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
            />
            {errors.name && <p className="text-error text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Price (USD) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="E.g., 1199.99"
              step="0.01"
              min="0"
              disabled={isLoading}
              className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
            />
            {errors.price && <p className="text-error text-sm mt-1">{errors.price}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              disabled={isLoading}
              className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
            >
              {Object.entries(PRODUCT_CATEGORIES).map(([key, value]) => (
                <option key={value} value={value}>
                  {key.charAt(0) + key.slice(1).toLowerCase()}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-error text-sm mt-1">{errors.category}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Product Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product details..."
              rows={4}
              disabled={isLoading}
              className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50 resize-y"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Image URL
            </label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              disabled={isLoading}
              className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
            />
            <p className="text-on-surface-variant text-xs mt-1">
              Leave empty for placeholder image
            </p>
          </div>

          {/* Configurable Checkbox */}
          <div className="flex items-center gap-3 p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
            <input
              type="checkbox"
              name="isConfigurable"
              id="isConfigurable"
              checked={formData.isConfigurable}
              onChange={handleChange}
              disabled={isLoading}
              className="w-5 h-5 cursor-pointer"
            />
            <label htmlFor="isConfigurable" className="flex-1 cursor-pointer">
              <p className="font-medium text-on-surface">Configurable Product</p>
              <p className="text-xs text-on-surface-variant">
                Enable this for laptops and workstations that can be customized
              </p>
            </label>
          </div>

          {/* Form Actions */}
          <div className="flex gap-3 pt-4 border-t border-outline-variant/20">
            <button
              type="button"
              onClick={onCancel}
              disabled={isLoading}
              className="flex-1 px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface font-semibold hover:bg-surface-container-highest transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-3 bg-primary text-on-primary rounded-lg font-bold uppercase tracking-[0.1em] hover:opacity-90 disabled:opacity-50 transition-all"
            >
              {isLoading ? 'Saving...' : product ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
