import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { customerController } from '../../api/controllers/customerController.js';

export default function Customers() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setIsLoading(true);
      setError('');
      const allCustomers = await customerController.getAllCustomers();
      setCustomers(allCustomers || []);
    } catch (err) {
      setError(err.message || 'Failed to load customers');
      console.error('Error loading customers:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleViewDetails = (customer) => {
    setSelectedCustomer(customer);
    setShowDetails(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedCustomer(null);
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.city.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch;
  });

  const sortedCustomers = filteredCustomers.sort((a, b) => {
    return (b.totalOrders || 0) - (a.totalOrders || 0);
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-surface-container border-b border-outline-variant/20 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-primary mb-2">Customers</h1>
              <p className="text-on-surface-variant">Manage and view customer information</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary">{customers.length}</p>
              <p className="text-on-surface-variant text-sm">Total Customers</p>
            </div>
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

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6">
            <p className="text-on-surface-variant text-sm mb-2">Total Customers</p>
            <p className="text-3xl font-bold text-primary">{customers.length}</p>
          </div>
          <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6">
            <p className="text-on-surface-variant text-sm mb-2">Total Revenue</p>
            <p className="text-3xl font-bold text-on-surface">
              ${customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6">
            <p className="text-on-surface-variant text-sm mb-2">Avg. Orders</p>
            <p className="text-3xl font-bold text-on-surface">
              {customers.length > 0
                ? (customers.reduce((sum, c) => sum + (c.totalOrders || 0), 0) / customers.length).toFixed(1)
                : 0
              }
            </p>
          </div>
          <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6">
            <p className="text-on-surface-variant text-sm mb-2">Avg. Spent</p>
            <p className="text-3xl font-bold text-on-surface">
              ${customers.length > 0
                ? (customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0) / customers.length).toLocaleString('en-US', { maximumFractionDigits: 0 })
                : 0
              }
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="bg-surface-container rounded-lg border border-outline-variant/20 p-6 mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by customer name, email, or city..."
            className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Customers Table */}
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-20 bg-surface-container-lowest animate-pulse rounded-lg"></div>
            ))}
          </div>
        ) : sortedCustomers.length === 0 ? (
          <div className="text-center py-12 bg-surface-container rounded-lg border border-outline-variant/20">
            <span className="material-symbols-outlined text-6xl text-on-surface-variant mb-4 block">
              person
            </span>
            <h3 className="text-xl font-bold text-on-surface mb-2">No Customers Found</h3>
            <p className="text-on-surface-variant">
              {searchQuery ? 'Try adjusting your search' : 'No customers in the system yet'}
            </p>
          </div>
        ) : (
          <div className="bg-surface-container rounded-lg border border-outline-variant/20 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-outline-variant/20 bg-surface-container-lowest">
                    <th className="text-left py-4 px-6 text-on-surface-variant font-semibold">Name</th>
                    <th className="text-left py-4 px-6 text-on-surface-variant font-semibold">Email</th>
                    <th className="text-left py-4 px-6 text-on-surface-variant font-semibold">Location</th>
                    <th className="text-center py-4 px-6 text-on-surface-variant font-semibold">Orders</th>
                    <th className="text-right py-4 px-6 text-on-surface-variant font-semibold">Total Spent</th>
                    <th className="text-center py-4 px-6 text-on-surface-variant font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedCustomers.map((customer, idx) => (
                    <tr
                      key={customer.id}
                      className={`border-b border-outline-variant/10 hover:bg-surface-container-lowest transition-colors ${
                        idx % 2 === 0 ? 'bg-transparent' : 'bg-surface-container-lowest/50'
                      }`}
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-primary font-bold">
                              {customer.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="font-bold text-on-surface">{customer.name}</p>
                            <p className="text-xs text-on-surface-variant">
                              Since {new Date(customer.joinDate).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-on-surface-variant font-mono text-xs">
                        {customer.email}
                      </td>
                      <td className="py-4 px-6 text-on-surface-variant">
                        <div className="text-sm">
                          <p>{customer.city}</p>
                          <p className="text-xs">{customer.state}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm">
                          {customer.totalOrders || 0}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right font-bold text-primary">
                        ${(customer.totalSpent || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button
                          onClick={() => handleViewDetails(customer)}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors font-semibold text-sm"
                        >
                          <span className="material-symbols-outlined text-lg">info</span>
                          Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Info */}
        <div className="mt-8 p-4 bg-surface-container rounded-lg border border-outline-variant/20 text-sm text-on-surface-variant">
          <p className="mb-2 font-semibold text-on-surface">Info:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Customers are automatically created from completed orders</li>
            <li>View detailed customer information and order history by clicking "Details"</li>
            <li>Customer statistics are calculated from all their orders</li>
          </ul>
        </div>
      </div>

      {/* Customer Details Modal */}
      {showDetails && selectedCustomer && (
        <CustomerDetailsModal
          customer={selectedCustomer}
          onClose={handleCloseDetails}
        />
      )}
    </div>
  );
}

function CustomerDetailsModal({ customer, onClose }) {
  const [customerOrders, setCustomerOrders] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCustomerOrders();
  }, [customer.id]);

  const loadCustomerOrders = async () => {
    try {
      setIsLoading(true);
      setError('');
      const data = await customerController.getCustomerOrders(customer.id);
      setCustomerOrders(data);
    } catch (err) {
      setError(err.message || 'Failed to load customer orders');
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface-container rounded-lg border border-outline-variant/20 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-surface-container border-b border-outline-variant/20 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-on-surface">Customer Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface-container-highest rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {error && (
            <div className="bg-error/10 border border-error/30 rounded-lg p-4">
              <p className="text-error font-medium">{error}</p>
            </div>
          )}

          {/* Customer Info */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-on-surface-variant text-sm mb-1">Name</p>
              <p className="text-lg font-bold text-on-surface">{customer.name}</p>
            </div>
            <div>
              <p className="text-on-surface-variant text-sm mb-1">Email</p>
              <p className="text-lg font-mono text-on-surface">{customer.email}</p>
            </div>
            <div>
              <p className="text-on-surface-variant text-sm mb-1">Phone</p>
              <p className="text-lg text-on-surface">{customer.phone}</p>
            </div>
            <div>
              <p className="text-on-surface-variant text-sm mb-1">Customer Since</p>
              <p className="text-lg text-on-surface">{new Date(customer.joinDate).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Address */}
          <div className="border-t border-outline-variant/20 pt-6">
            <h3 className="text-lg font-bold text-on-surface mb-4">Address</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-on-surface-variant text-sm mb-1">Street</p>
                <p className="text-on-surface">{customer.address}</p>
              </div>
              <div>
                <p className="text-on-surface-variant text-sm mb-1">City</p>
                <p className="text-on-surface">{customer.city}</p>
              </div>
              <div>
                <p className="text-on-surface-variant text-sm mb-1">State</p>
                <p className="text-on-surface">{customer.state}</p>
              </div>
              <div>
                <p className="text-on-surface-variant text-sm mb-1">Zip Code</p>
                <p className="text-on-surface">{customer.zipCode}</p>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="border-t border-outline-variant/20 pt-6">
            <h3 className="text-lg font-bold text-on-surface mb-4">Statistics</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-surface-container-lowest rounded-lg p-4">
                <p className="text-on-surface-variant text-sm mb-2">Total Orders</p>
                <p className="text-2xl font-bold text-primary">{customer.totalOrders || 0}</p>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-4">
                <p className="text-on-surface-variant text-sm mb-2">Total Spent</p>
                <p className="text-2xl font-bold text-on-surface">
                  ${(customer.totalSpent || 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
                </p>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-4">
                <p className="text-on-surface-variant text-sm mb-2">Avg. Order Value</p>
                <p className="text-2xl font-bold text-on-surface">
                  ${customer.totalOrders > 0
                    ? ((customer.totalSpent || 0) / customer.totalOrders).toLocaleString('en-US', { maximumFractionDigits: 0 })
                    : 0
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Orders */}
          <div className="border-t border-outline-variant/20 pt-6">
            <h3 className="text-lg font-bold text-on-surface mb-4">Order History</h3>
            {isLoading ? (
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="h-12 bg-surface-container-lowest animate-pulse rounded-lg"></div>
                ))}
              </div>
            ) : customerOrders?.orders?.length === 0 ? (
              <p className="text-on-surface-variant">No orders found</p>
            ) : (
              <div className="space-y-2">
                {customerOrders?.orders?.map(order => (
                  <div key={order.id} className="bg-surface-container-lowest rounded-lg p-4 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-on-surface">Order #{order.id}</p>
                      <p className="text-sm text-on-surface-variant">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-on-surface">${(order.total || 0).toLocaleString('en-US', { maximumFractionDigits: 2 })}</p>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                        order.status === 'Delivered' ? 'bg-teal-500/10 text-teal-200 border border-teal-500/20' :
                        order.status === 'Shipped' ? 'bg-blue-500/10 text-blue-200 border border-blue-500/20' :
                        order.status === 'Processing' ? 'bg-indigo-500/10 text-indigo-200 border border-indigo-500/20' :
                        'bg-slate-500/10 text-slate-200 border border-slate-500/20'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Close Button */}
          <div className="border-t border-outline-variant/20 pt-6">
            <button
              onClick={onClose}
              className="w-full px-4 py-3 bg-primary text-on-primary rounded-lg font-bold uppercase tracking-[0.1em] hover:opacity-90 transition-all"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
