import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productController } from '../../api/controllers/productController.js';
import { orderController } from '../../api/controllers/orderController.js';
import { customerController } from '../../api/controllers/customerController.js';
import { categoryController } from '../../api/controllers/categoryController.js';
import { useAdmin } from '../context/AdminContext';

export default function AdminDashboard() {
  const { admin } = useAdmin();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalCustomers: 0,
    totalCategories: 0,
    recentOrders: [],
    topCustomers: [],
    orderStats: {
      processing: 0,
      shipped: 0,
      delivered: 0,
      cancelled: 0
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setIsLoading(true);

      // Get all data
      const products = await productController.getAllProducts();
      const orders = await orderController.getAllOrders();
      const customers = await customerController.getAllCustomers();
      const categories = await categoryController.getAllCategories();

      // Calculate order status breakdown
      const orderStats = {
        processing: orders.filter(o => o.status === 'Processing').length,
        shipped: orders.filter(o => o.status === 'Shipped').length,
        delivered: orders.filter(o => o.status === 'Delivered').length,
        cancelled: orders.filter(o => o.status === 'Cancelled').length
      };

      // Calculate revenue
      const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

      // Get recent orders (newest first)
      const recentOrders = orders.sort((a, b) => {
        const dateA = new Date(b.createdAt || b.date || 0);
        const dateB = new Date(a.createdAt || a.date || 0);
        return dateA - dateB;
      }).slice(0, 8);

      // Get top customers by spending
      const topCustomers = customers
        .sort((a, b) => (b.totalSpent || 0) - (a.totalSpent || 0))
        .slice(0, 5);

      setStats({
        totalProducts: products.length,
        totalOrders: orders.length,
        totalRevenue: totalRevenue,
        totalCustomers: customers.length,
        totalCategories: categories.length,
        recentOrders: recentOrders,
        topCustomers: topCustomers,
        orderStats: orderStats
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container border-b border-outline-variant/20 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-primary mb-2">Dashboard</h1>
          <p className="text-on-surface-variant">
            Welcome back, <span className="font-semibold text-on-surface">{admin?.name}</span>
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {/* Total Products */}
          <Link to="/admin/products" className="group">
            <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6 hover:border-primary/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-on-surface-variant text-xs font-medium uppercase tracking-wider">Products</h3>
                <span className="material-symbols-outlined text-primary text-2xl">inventory_2</span>
              </div>
              {isLoading ? (
                <div className="h-8 bg-surface-container-lowest animate-pulse rounded"></div>
              ) : (
                <p className="text-3xl font-bold text-primary">{stats.totalProducts}</p>
              )}
            </div>
          </Link>

          {/* Total Orders */}
          <Link to="/admin/orders" className="group">
            <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6 hover:border-primary/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-on-surface-variant text-xs font-medium uppercase tracking-wider">Orders</h3>
                <span className="material-symbols-outlined text-primary text-2xl">shopping_cart</span>
              </div>
              {isLoading ? (
                <div className="h-8 bg-surface-container-lowest animate-pulse rounded"></div>
              ) : (
                <p className="text-3xl font-bold text-primary">{stats.totalOrders}</p>
              )}
            </div>
          </Link>

          {/* Total Revenue */}
          <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-on-surface-variant text-xs font-medium uppercase tracking-wider">Revenue</h3>
              <span className="material-symbols-outlined text-primary text-2xl">payments</span>
            </div>
            {isLoading ? (
              <div className="h-8 bg-surface-container-lowest animate-pulse rounded"></div>
            ) : (
              <p className="text-3xl font-bold text-primary">${stats.totalRevenue.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
            )}
          </div>

          {/* Total Customers */}
          <Link to="/admin/customers" className="group">
            <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6 hover:border-primary/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-on-surface-variant text-xs font-medium uppercase tracking-wider">Customers</h3>
                <span className="material-symbols-outlined text-primary text-2xl">people</span>
              </div>
              {isLoading ? (
                <div className="h-8 bg-surface-container-lowest animate-pulse rounded"></div>
              ) : (
                <p className="text-3xl font-bold text-primary">{stats.totalCustomers}</p>
              )}
            </div>
          </Link>

          {/* Total Categories */}
          <Link to="/admin/categories" className="group">
            <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6 hover:border-primary/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-on-surface-variant text-xs font-medium uppercase tracking-wider">Categories</h3>
                <span className="material-symbols-outlined text-primary text-2xl">category</span>
              </div>
              {isLoading ? (
                <div className="h-8 bg-surface-container-lowest animate-pulse rounded"></div>
              ) : (
                <p className="text-3xl font-bold text-primary">{stats.totalCategories}</p>
              )}
            </div>
          </Link>
        </div>

        {/* Order Status Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          {/* Processing */}
          <div className="bg-indigo-500/10 rounded-lg border border-indigo-500/20 p-6">
            <p className="text-indigo-200 font-bold text-sm mb-2">Processing</p>
            <p className="text-3xl font-bold text-indigo-200">{stats.orderStats.processing}</p>
          </div>

          {/* Shipped */}
          <div className="bg-blue-500/10 rounded-lg border border-blue-500/20 p-6">
            <p className="text-blue-200 font-bold text-sm mb-2">Shipped</p>
            <p className="text-3xl font-bold text-blue-200">{stats.orderStats.shipped}</p>
          </div>

          {/* Delivered */}
          <div className="bg-teal-500/10 rounded-lg border border-teal-500/20 p-6">
            <p className="text-teal-200 font-bold text-sm mb-2">Delivered</p>
            <p className="text-3xl font-bold text-teal-200">{stats.orderStats.delivered}</p>
          </div>

          {/* Cancelled */}
          <div className="bg-slate-500/10 rounded-lg border border-slate-500/20 p-6">
            <p className="text-slate-200 font-bold text-sm mb-2">Cancelled</p>
            <p className="text-3xl font-bold text-slate-200">{stats.orderStats.cancelled}</p>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders */}
          <div className="lg:col-span-2">
            <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-on-surface">Recent Orders</h2>
                <Link to="/admin/orders" className="text-primary hover:underline text-sm font-semibold">
                  View All →
                </Link>
              </div>

              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="h-12 bg-surface-container-lowest animate-pulse rounded"></div>
                  ))}
                </div>
              ) : stats.recentOrders.length === 0 ? (
                <p className="text-on-surface-variant text-center py-8">No orders yet</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-outline-variant/20">
                        <th className="text-left py-3 px-4 text-on-surface-variant font-semibold">Order ID</th>
                        <th className="text-left py-3 px-4 text-on-surface-variant font-semibold">Customer</th>
                        <th className="text-left py-3 px-4 text-on-surface-variant font-semibold">Date</th>
                        <th className="text-right py-3 px-4 text-on-surface-variant font-semibold">Amount</th>
                        <th className="text-center py-3 px-4 text-on-surface-variant font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentOrders.map(order => (
                        <tr key={order.id} className="border-b border-outline-variant/10 hover:bg-surface-container-lowest transition-colors">
                          <td className="py-3 px-4 text-on-surface font-mono text-xs">{order.id}</td>
                          <td className="py-3 px-4 text-on-surface text-sm">{order.customerName || order.customerEmail?.split('@')[0]}</td>
                          <td className="py-3 px-4 text-on-surface-variant text-sm">
                            {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : order.date}
                          </td>
                          <td className="py-3 px-4 text-right text-primary font-bold">
                            ${(order.total || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                              order.status === 'Delivered' ? 'bg-teal-500/10 text-teal-200 border border-teal-500/20' :
                              order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-200 border border-blue-500/20' :
                              order.status === 'Processing' ? 'bg-indigo-500/10 text-indigo-200 border border-indigo-500/20' :
                              'bg-slate-500/10 text-slate-200 border border-slate-500/20'
                            }`}>
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Top Customers Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6 h-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-on-surface">Top Customers</h2>
                <Link to="/admin/customers" className="text-primary hover:underline text-xs font-semibold">
                  View →
                </Link>
              </div>

              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-16 bg-surface-container-lowest animate-pulse rounded"></div>
                  ))}
                </div>
              ) : stats.topCustomers.length === 0 ? (
                <p className="text-on-surface-variant text-center py-8 text-sm">No customers yet</p>
              ) : (
                <div className="space-y-4">
                  {stats.topCustomers.map((customer, idx) => (
                    <div key={customer.id} className="flex items-center gap-3 p-3 bg-surface-container-lowest rounded-lg">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-primary font-bold text-sm">{idx + 1}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-on-surface font-semibold text-sm truncate">{customer.name}</p>
                        <p className="text-on-surface-variant text-xs">
                          {customer.totalOrders} orders
                        </p>
                      </div>
                      <p className="text-primary font-bold text-sm flex-shrink-0">
                        ${(customer.totalSpent || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
