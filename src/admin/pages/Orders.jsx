import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderController } from '../../api/controllers/orderController.js';
import { ORDER_STATUSES } from '../../api/constants.js';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadOrders();
  }, []);

  useEffect(() => {
    filterOrders();
  }, [orders, statusFilter, searchQuery]);

  const loadOrders = async () => {
    try {
      setIsLoading(true);
      setError('');
      const allOrders = await orderController.getAllOrders();
      setOrders(allOrders || []);
    } catch (err) {
      setError(err.message || 'Failed to load orders');
      console.error('Error loading orders:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const filterOrders = () => {
    let filtered = [...orders];

    // Filter by status
    if (statusFilter !== 'All') {
      filtered = filtered.filter(order => order.status === statusFilter);
    }

    // Filter by search query (order ID or email)
    if (searchQuery.trim()) {
      filtered = filtered.filter(order =>
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (order.shippingAddress?.email || '').toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredOrders(filtered);
  };

  const handleViewOrder = (orderId) => {
    navigate(`/admin/orders/${orderId}`);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Processing':
        return 'bg-indigo-500/10 text-indigo-200 border border-indigo-500/20';
      case 'Shipped':
        return 'bg-blue-500/10 text-blue-200 border border-blue-500/20';
      case 'Delivered':
        return 'bg-teal-500/10 text-teal-200 border border-teal-500/20';
      case 'Cancelled':
        return 'bg-slate-500/10 text-slate-200 border border-slate-500/20';
      default:
        return 'bg-primary/10 text-primary';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container border-b border-outline-variant/20 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-2">Orders</h1>
          <p className="text-on-surface-variant">Manage and process customer orders</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Error Message */}
        {error && (
          <div className="bg-error/10 border border-error/30 rounded-lg p-4 mb-6">
            <p className="text-error font-medium">{error}</p>
            <button
              onClick={loadOrders}
              className="text-error underline text-sm mt-2 hover:opacity-80"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Filters */}
        <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Search by Order ID or Email
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-on-surface mb-2">
                Filter by Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="All">All Orders</option>
                {Object.values(ORDER_STATUSES).map(status => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {/* Stats */}
            <div className="flex items-end">
              <div className="w-full">
                <p className="text-sm text-on-surface-variant mb-2">
                  Total: <span className="text-primary font-bold text-lg">{filteredOrders.length}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-surface-container-lowest animate-pulse rounded-lg"></div>
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-12 bg-surface-container rounded-lg border border-outline-variant/20">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 block">
              shopping_cart
            </span>
            <h3 className="text-xl font-bold text-on-surface mb-2">No Orders Found</h3>
            <p className="text-on-surface-variant">
              {searchQuery || statusFilter !== 'All'
                ? 'Try adjusting your filters'
                : 'No orders yet'}
            </p>
          </div>
        ) : (
          <div className="bg-surface-container rounded-lg border border-outline-variant/20 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-outline-variant/20 bg-surface-container-lowest">
                    <th className="text-left py-4 px-6 text-on-surface-variant font-semibold">Order ID</th>
                    <th className="text-left py-4 px-6 text-on-surface-variant font-semibold">Date</th>
                    <th className="text-left py-4 px-6 text-on-surface-variant font-semibold">Items</th>
                    <th className="text-right py-4 px-6 text-on-surface-variant font-semibold">Total</th>
                    <th className="text-left py-4 px-6 text-on-surface-variant font-semibold">Status</th>
                    <th className="text-center py-4 px-6 text-on-surface-variant font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order, idx) => (
                    <tr
                      key={order.id}
                      className={`border-b border-outline-variant/10 hover:bg-surface-container-lowest transition-colors ${
                        idx % 2 === 0 ? 'bg-transparent' : 'bg-surface-container-lowest/50'
                      }`}
                    >
                      <td className="py-4 px-6 text-on-surface font-mono text-xs">{order.id}</td>
                      <td className="py-4 px-6 text-on-surface-variant">{order.date}</td>
                      <td className="py-4 px-6 text-on-surface-variant">{order.items?.length || 0} items</td>
                      <td className="py-4 px-6 text-right text-primary font-bold">
                        ${order.total?.toFixed(2) || '0.00'}
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button
                          onClick={() => handleViewOrder(order.id)}
                          className="text-primary hover:underline font-semibold text-sm"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
