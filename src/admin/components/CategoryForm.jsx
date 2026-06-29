import React, { useState, useEffect } from 'react';

export default function CategoryForm({ category = null, onSubmit, onCancel, isLoading = false }) {
  const [formData, setFormData] = useState({
    name: '',
    key: '',
    description: ''
  });
  const [errors, setErrors] = useState({});

  // Initialize form with category data if editing
  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name || '',
        key: category.key || '',
        description: category.description || ''
      });
    }
  }, [category]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Category name is required';
    }

    if (!formData.key.trim()) {
      newErrors.key = 'Category key is required';
    } else if (!/^[a-z0-9_-]+$/.test(formData.key)) {
      newErrors.key = 'Key must contain only lowercase letters, numbers, hyphens, and underscores';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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
            {category ? 'Edit Category' : 'Create New Category'}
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
          {/* Category Name */}
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Category Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="E.g., Laptops, Accessories"
              disabled={isLoading}
              className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
            />
            {errors.name && <p className="text-error text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Category Key */}
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Category Key (Identifier) *
            </label>
            <input
              type="text"
              name="key"
              value={formData.key}
              onChange={handleChange}
              placeholder="E.g., laptops, gaming-accessories"
              disabled={isLoading || !!category} // Disable editing key for existing categories
              className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
            />
            {errors.key && <p className="text-error text-sm mt-1">{errors.key}</p>}
            <p className="text-on-surface-variant text-xs mt-1">
              Lowercase letters, numbers, hyphens, and underscores only
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-on-surface mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description of this category..."
              disabled={isLoading}
              rows="4"
              className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50 resize-none"
            />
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
              {isLoading ? 'Saving...' : category ? 'Update Category' : 'Create Category'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
