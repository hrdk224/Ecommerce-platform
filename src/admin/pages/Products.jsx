import React, { useState, useEffect } from 'react';
import { productController } from '../../api/controllers/productController.js';
import { PRODUCT_CATEGORIES } from '../../api/constants.js';
import ProductForm from '../components/ProductForm';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, categoryFilter, searchQuery]);

  const loadProducts = async () => {
    try {
      setIsLoading(true);
      setError('');
      const allProducts = await productController.getAllProducts();
      setProducts(allProducts || []);
    } catch (err) {
      setError(err.message || 'Failed to load products');
      console.error('Error loading products:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const filterProducts = () => {
    let filtered = [...products];

    // Filter by category
    if (categoryFilter !== 'All') {
      filtered = filtered.filter(p => p.category === categoryFilter);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const handleCreateProduct = async (formData) => {
    try {
      setFormLoading(true);
      setError('');
      const newProduct = await productController.createProduct(formData);
      setProducts([...products, newProduct]);
      setShowForm(false);
      setSuccessMessage('Product created successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to create product');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateProduct = async (formData) => {
    try {
      setFormLoading(true);
      setError('');
      const updatedProduct = await productController.updateProduct(editingProduct.id, formData);
      setProducts(products.map(p => p.id === editingProduct.id ? updatedProduct : p));
      setEditingProduct(null);
      setShowForm(false);
      setSuccessMessage('Product updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to update product');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      setError('');
      await productController.deleteProduct(productId);
      setProducts(products.filter(p => p.id !== productId));
      setSuccessMessage('Product deleted successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to delete product');
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container border-b border-outline-variant/20 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-primary mb-2">Products</h1>
              <p className="text-on-surface-variant">Manage your product catalog</p>
            </div>
            <button
              onClick={() => {
                setEditingProduct(null);
                setShowForm(true);
              }}
              className="flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-lg font-bold uppercase tracking-[0.1em] hover:opacity-90 transition-all"
            >
              <span className="material-symbols-outlined">add</span>
              Add Product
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

        {/* Filters */}
        <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Search Products
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name..."
                className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Filter by Category
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="All">All Categories</option>
                {Object.entries(PRODUCT_CATEGORIES).map(([key, value]) => (
                  <option key={value} value={value}>
                    {key.charAt(0) + key.slice(1).toLowerCase()}
                  </option>
                ))}
              </select>
            </div>

            {/* Stats */}
            <div className="flex items-end">
              <div className="w-full">
                <p className="text-sm text-on-surface-variant mb-2">
                  Total: <span className="text-primary font-bold text-lg">{filteredProducts.length}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Products Grid/Table */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-64 bg-surface-container-lowest animate-pulse rounded-lg"></div>
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12 bg-surface-container rounded-lg border border-outline-variant/20">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 block">
              inventory_2
            </span>
            <h3 className="text-xl font-bold text-on-surface mb-2">No Products Found</h3>
            <p className="text-on-surface-variant">
              {searchQuery || categoryFilter !== 'All'
                ? 'Try adjusting your filters'
                : 'Start by creating your first product'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div
                key={product.id}
                className="bg-surface-container rounded-lg border border-outline-variant/20 overflow-hidden hover:border-outline-variant/40 transition-all"
              >
                {/* Product Image */}
                <div className="relative w-full aspect-square bg-surface-container-lowest overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x300?text=No+Image';
                    }}
                  />
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <p className="text-xs text-on-surface-variant uppercase tracking-wider mb-1">
                    {product.category}
                  </p>
                  <h3 className="font-bold text-on-surface mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-on-surface-variant mb-4 line-clamp-2">
                    {product.description || 'No description provided.'}
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <p className="text-2xl font-bold text-primary">${(parseFloat(product.price) || 0).toFixed(2)}</p>
                    {product.isConfigurable && (
                      <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded">
                        Configurable
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditProduct(product)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-surface-container-lowest hover:bg-surface-container-highest text-on-surface rounded-lg transition-colors font-semibold text-sm"
                    >
                      <span className="material-symbols-outlined text-base">edit</span>
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-error/10 hover:bg-error/20 text-error rounded-lg transition-colors font-semibold text-sm"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Form Modal */}
      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
          onCancel={handleFormCancel}
          isLoading={formLoading}
        />
      )}
    </div>
  );
}
