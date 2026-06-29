import React, { useState, useEffect } from 'react';
import { categoryController } from '../../api/controllers/categoryController.js';
import CategoryForm from '../components/CategoryForm';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setIsLoading(true);
      setError('');
      const allCategories = await categoryController.getAllCategories();
      setCategories(allCategories || []);
    } catch (err) {
      setError(err.message || 'Failed to load categories');
      console.error('Error loading categories:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateCategory = async (formData) => {
    try {
      setFormLoading(true);
      setError('');
      const newCategory = await categoryController.createCategory(formData);
      setCategories([...categories, newCategory]);
      setShowForm(false);
      setSuccessMessage('Category created successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to create category');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateCategory = async (formData) => {
    try {
      setFormLoading(true);
      setError('');
      const updatedCategory = await categoryController.updateCategory(editingCategory.id, formData);
      setCategories(categories.map(c => c.id === editingCategory.id ? updatedCategory : c));
      setEditingCategory(null);
      setShowForm(false);
      setSuccessMessage('Category updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to update category');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteCategory = async (categoryId, categoryName) => {
    if (!window.confirm(`Are you sure you want to delete "${categoryName}"?`)) {
      return;
    }

    try {
      setError('');
      await categoryController.deleteCategory(categoryId);
      setCategories(categories.filter(c => c.id !== categoryId));
      setSuccessMessage('Category deleted successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to delete category');
    }
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
    setShowForm(true);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingCategory(null);
    setError('');
  };

  const isDefaultCategory = (categoryId) => {
    const defaultIds = ['laptops', 'workstations', 'accessories', 'keyboards', 'displays', 'apparel'];
    return defaultIds.includes(categoryId);
  };

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.key.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container border-b border-outline-variant/20 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-primary mb-2">Categories</h1>
              <p className="text-on-surface-variant">Manage product categories</p>
            </div>
            <button
              onClick={() => {
                setEditingCategory(null);
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-lg font-bold uppercase tracking-[0.1em] hover:opacity-90 transition-all"
            >
              <span className="material-symbols-outlined">add</span>
              Add Category
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Messages */}
        {error && (
          <div className="bg-error/10 border border-error/30 rounded-lg p-4 mb-6">
            <p className="text-error font-medium">{error}</p>
          </div>
        )}

        {successMessage && (
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-6">
            <p className="text-green-600 font-medium">{successMessage}</p>
          </div>
        )}

        {/* Search */}
        <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6 mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by category name or key..."
            className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Categories Table */}
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-surface-container-lowest animate-pulse rounded-lg"></div>
            ))}
          </div>
        ) : filteredCategories.length === 0 ? (
          <div className="text-center py-12 bg-surface-container rounded-lg border border-outline-variant/20">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 block">
              category
            </span>
            <h3 className="text-xl font-bold text-on-surface mb-2">No Categories Found</h3>
            <p className="text-on-surface-variant">
              {searchQuery ? 'Try adjusting your search' : 'Start by creating your first category'}
            </p>
          </div>
        ) : (
          <div className="bg-surface-container rounded-lg border border-outline-variant/20 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-outline-variant/20 bg-surface-container-lowest">
                    <th className="text-left py-4 px-6 text-on-surface-variant font-semibold">Name</th>
                    <th className="text-left py-4 px-6 text-on-surface-variant font-semibold">Key</th>
                    <th className="text-left py-4 px-6 text-on-surface-variant font-semibold">Description</th>
                    <th className="text-center py-4 px-6 text-on-surface-variant font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCategories.map((category, idx) => (
                    <tr
                      key={category.id}
                      className={`border-b border-outline-variant/10 hover:bg-surface-container-lowest transition-colors ${
                        idx % 2 === 0 ? 'bg-transparent' : 'bg-surface-container-lowest/50'
                      }`}
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div>
                            <p className="font-bold text-on-surface">{category.name}</p>
                            {isDefaultCategory(category.id) && (
                              <p className="text-xs text-on-surface-variant">Default category</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-on-surface-variant font-mono text-xs">
                        {category.key}
                      </td>
                      <td className="py-4 px-6 text-on-surface-variant truncate max-w-xs">
                        {category.description || '-'}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleEditCategory(category)}
                            className="p-2 hover:bg-surface-container-highest rounded-lg transition-colors text-primary"
                            title="Edit category"
                          >
                            <span className="material-symbols-outlined">edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(category.id, category.name)}
                            disabled={isDefaultCategory(category.id)}
                            className="p-2 hover:bg-error/10 rounded-lg transition-colors text-error disabled:opacity-50 disabled:cursor-not-allowed"
                            title={isDefaultCategory(category.id) ? 'Cannot delete default category' : 'Delete category'}
                          >
                            <span className="material-symbols-outlined">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="mt-8 p-4 bg-surface-container rounded-lg border border-outline-variant/20 text-sm text-on-surface-variant">
          <p className="mb-2 font-semibold text-on-surface">Note:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Default categories (Laptops, Workstations, Accessories, etc.) cannot be deleted</li>
            <li>Category keys are permanent identifiers used in the product database</li>
            <li>Only create custom categories when needed for organization</li>
          </ul>
        </div>
      </div>

      {/* Category Form Modal */}
      {showForm && (
        <CategoryForm
          category={editingCategory}
          onSubmit={editingCategory ? handleUpdateCategory : handleCreateCategory}
          onCancel={handleFormCancel}
          isLoading={formLoading}
        />
      )}
    </div>
  );
}
