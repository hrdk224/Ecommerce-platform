import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderController } from '../../api/controllers/orderController.js';
import { ORDER_STATUSES } from '../../api/constants.js';

export default function OrderDetails() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [newStatus, setNewStatus] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState('');

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  useEffect(() => {
    if (order) {
      setNewStatus(order.status);
    }
  }, [order]);

  const loadOrder = async () => {
    try {
      setIsLoading(true);
      setError('');
      const orderData = await orderController.getOrderById(orderId);
      setOrder(orderData);
    } catch (err) {
      setError(err.message || 'Failed to load order');
      console.error('Error loading order:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (e) => {
    e.preventDefault();

    if (newStatus === order.status) {
      setError('Please select a different status');
      return;
    }

    try {
      setIsUpdating(true);
      setError('');
      setUpdateSuccess('');
      await orderController.updateOrderStatus(orderId, newStatus);
      setOrder({ ...order, status: newStatus });
      setUpdateSuccess(`Order status updated to ${newStatus}`);
      setTimeout(() => setUpdateSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'Failed to update order status');
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-surface-container-lowest animate-pulse rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error && !order) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="bg-error/10 border border-error/30 rounded-lg p-6 text-center">
            <p className="text-error font-bold mb-4">{error}</p>
            <button
              onClick={() => navigate('/admin/orders')}
              className="text-primary hover:underline font-semibold"
            >
              Back to Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <p className="text-on-surface-variant text-center">Order not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container border-b border-outline-variant/20 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/admin/orders')}
            className="flex items-center gap-2 text-primary hover:underline mb-4 font-semibold"
          >
            <span className="material-symbols-outlined">arrow_back</span>
            Back to Orders
          </button>
          <h1 className="text-4xl font-bold text-on-surface">Order {order.id}</h1>
          <p className="text-on-surface-variant mt-2">Manage order details and status</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-6">
        {/* Success Message */}
        {updateSuccess && (
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
            <p className="text-green-600 font-medium">{updateSuccess}</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-error/10 border border-error/30 rounded-lg p-4">
            <p className="text-error font-medium">{error}</p>
          </div>
        )}

        {/* Order Status & Actions */}
        <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6">
          <h2 className="text-2xl font-bold text-on-surface mb-6">Order Status</h2>

          <form onSubmit={handleStatusUpdate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-on-surface mb-3">
                Current Status: <span className="text-primary font-bold">{order.status}</span>
              </label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                disabled={isUpdating}
                className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
              >
                {Object.values(ORDER_STATUSES).map(status => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={isUpdating || newStatus === order.status}
              className="w-full bg-primary text-on-primary py-3 rounded-lg font-bold uppercase tracking-[0.1em] hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isUpdating ? 'Updating...' : 'Update Status'}
            </button>
          </form>
        </div>

        {/* Order Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Info */}
          <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6">
            <h3 className="text-lg font-bold text-on-surface mb-4">Order Information</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-on-surface-variant text-xs uppercase tracking-wider">Order ID</p>
                <p className="text-on-surface font-mono">{order.id}</p>
              </div>
              <div>
                <p className="text-on-surface-variant text-xs uppercase tracking-wider">Order Date</p>
                <p className="text-on-surface">{order.date}</p>
              </div>
              <div>
                <p className="text-on-surface-variant text-xs uppercase tracking-wider">Total Amount</p>
                <p className="text-primary font-bold text-lg">${order.total?.toFixed(2) || '0.00'}</p>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6">
            <h3 className="text-lg font-bold text-on-surface mb-4">Shipping Address</h3>
            <div className="space-y-2 text-sm">
              <p className="text-on-surface">{order.shippingAddress?.street || 'N/A'}</p>
              <p className="text-on-surface">
                {order.shippingAddress?.city}, {order.shippingAddress?.state}{' '}
                {order.shippingAddress?.zipCode || ''}
              </p>
              <p className="text-on-surface-variant text-xs mt-4">Email:</p>
              <p className="text-on-surface">{order.shippingAddress?.email || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6">
          <h3 className="text-lg font-bold text-on-surface mb-6">Order Items</h3>

          {order.items && order.items.length > 0 ? (
            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-start p-4 bg-surface-container-lowest rounded-lg border border-outline-variant/10"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-on-surface">{item.name}</p>
                    {item.specs && (
                      <p className="text-xs text-on-surface-variant mt-1">
                        Specs: {JSON.stringify(item.specs)}
                      </p>
                    )}
                    <p className="text-sm text-on-surface-variant mt-2">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">${item.price?.toFixed(2) || '0.00'}</p>
                    <p className="text-xs text-on-surface-variant mt-1">
                      Total: ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}

              {/* Order Total */}
              <div className="mt-6 pt-6 border-t border-outline-variant/20">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-on-surface">Order Total:</span>
                  <span className="text-2xl font-bold text-primary">${order.total?.toFixed(2) || '0.00'}</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-on-surface-variant text-center py-8">No items in this order</p>
          )}
        </div>
      </div>
    </div>
  );
}
