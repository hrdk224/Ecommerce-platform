// Customer Management Controller
// Derives customer records from the canonical order store plus the registered
// user accounts. All methods are async to match the (async) orderController.

import { orderController } from './orderController.js';
import { authController } from './authController.js';

// Build the customer list by aggregating orders per customer email, enriched
// with any registered-account details.
const getAllCustomers = async () => {
  try {
    const orders = await orderController.getAllOrders();
    const accounts = authController.getAllAccounts
      ? authController.getAllAccounts()
      : [];

    const byEmail = {};

    // Seed from registered accounts so customers appear even before ordering.
    accounts.forEach(acc => {
      if (!acc.email) return;
      byEmail[acc.email] = {
        id: acc.email,
        email: acc.email,
        name: acc.name || acc.email.split('@')[0],
        phone: acc.phone || '-',
        address: acc.shippingAddress?.street || '-',
        city: acc.shippingAddress?.city || '-',
        state: acc.shippingAddress?.state || '-',
        zipCode: acc.shippingAddress?.zipCode || '-',
        totalOrders: 0,
        totalSpent: 0,
        lastOrderDate: null,
        joinDate: acc.createdAt || new Date().toISOString()
      };
    });

    // Aggregate orders.
    orders.forEach(order => {
      const email = order.customerEmail;
      if (!email) return;

      if (!byEmail[email]) {
        byEmail[email] = {
          id: email,
          email,
          name: order.customerName || email.split('@')[0],
          phone: '-',
          address: order.shippingAddress?.street || '-',
          city: order.shippingAddress?.city || '-',
          state: order.shippingAddress?.state || '-',
          zipCode: order.shippingAddress?.zipCode || '-',
          totalOrders: 0,
          totalSpent: 0,
          lastOrderDate: null,
          joinDate: order.createdAt || new Date().toISOString()
        };
      }

      const customer = byEmail[email];
      customer.totalOrders += 1;
      customer.totalSpent += Number(order.total) || 0;

      // Fill in address from the most recent order if missing.
      if (customer.address === '-' && order.shippingAddress?.street) {
        customer.address = order.shippingAddress.street;
        customer.city = order.shippingAddress.city || '-';
        customer.state = order.shippingAddress.state || '-';
        customer.zipCode = order.shippingAddress.zipCode || '-';
      }

      if (!customer.lastOrderDate || new Date(order.createdAt) > new Date(customer.lastOrderDate)) {
        customer.lastOrderDate = order.createdAt;
      }
    });

    return Object.values(byEmail);
  } catch (err) {
    console.error('Error getting all customers:', err);
    throw new Error('Failed to fetch customers');
  }
};

const getCustomerById = async (customerId) => {
  const customers = await getAllCustomers();
  const customer = customers.find(c => c.id === customerId);
  if (!customer) {
    throw new Error(`Customer with ID ${customerId} not found`);
  }
  return customer;
};

const getCustomerOrders = async (customerId) => {
  const customer = await getCustomerById(customerId);
  const orders = await orderController.getAllOrders();
  const customerOrders = orders.filter(o => o.customerEmail === customerId);

  return {
    customer,
    orders: customerOrders,
    orderCount: customerOrders.length,
    totalSpent: customerOrders.reduce((sum, o) => sum + (Number(o.total) || 0), 0)
  };
};

const searchCustomers = async (query) => {
  const customers = await getAllCustomers();
  const q = (query || '').toLowerCase();
  return customers.filter(c =>
    c.name.toLowerCase().includes(q) ||
    c.email.toLowerCase().includes(q) ||
    (c.city || '').toLowerCase().includes(q)
  );
};

const getCustomerStats = async () => {
  const customers = await getAllCustomers();
  const totalSpent = customers.reduce((sum, c) => sum + (c.totalSpent || 0), 0);
  const totalOrders = customers.reduce((sum, c) => sum + (c.totalOrders || 0), 0);

  return {
    totalCustomers: customers.length,
    totalRevenue: totalSpent,
    averageOrderValue: totalOrders > 0 ? totalSpent / totalOrders : 0,
    recentCustomers: [...customers]
      .sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate))
      .slice(0, 5)
  };
};

export const customerController = {
  getAllCustomers,
  getCustomerById,
  getCustomerOrders,
  searchCustomers,
  getCustomerStats
};
