// Order Controller - Centralized order management
// Mock backend backed by a SINGLE localStorage key so the customer checkout,
// the customer's order history, and the admin panel all read/write the same data.
// When Supabase is wired in, only the internals of these functions change.

import { ORDER_STATUSES } from '../constants.js';
import { API_CONFIG } from '../constants.js';
import { supabase } from '../supabaseClient.js';

const ORDERS_KEY = 'core_tech_all_orders';

// Helper to map Supabase snake_case to frontend camelCase expectations
const mapSupabaseOrder = (o) => ({
  id: o.id,
  date: o.createdAt ? o.createdAt.split('T')[0] : null,
  createdAt: o.createdAt,
  status: o.status,
  total: Number(o.total),
  items: (o.order_items || []).map(item => ({
    id: item.product_id,
    name: item.name,
    price: Number(item.price),
    quantity: item.quantity,
    specs: item.specs
  })),
  shippingAddress: o.shipping_address,
  customerEmail: o.user_email,
  customerName: o.customer_name
});

const readOrders = () => {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error('Failed to read orders:', err);
    return [];
  }
};

const writeOrders = (orders) => {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (err) {
    console.error('Failed to write orders:', err);
  }
};

export const orderController = {
  // Create order. Accepts a structured shippingAddress object.
  createOrder: async (orderData) => {
    const { items, total, shippingAddress, userEmail, customerName } = orderData;

    if (!items || items.length === 0) {
      return Promise.reject(new Error('Order must contain at least one item'));
    }
    if (!total || total <= 0) {
      return Promise.reject(new Error('Invalid order total'));
    }
    if (!shippingAddress) {
      return Promise.reject(new Error('Shipping address is required'));
    }

    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`;

    const address = typeof shippingAddress === 'string'
      ? { street: shippingAddress, city: '', state: '', zipCode: '', email: userEmail || '' }
      : { ...shippingAddress, email: shippingAddress.email || userEmail || '' };

    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data: orderResult, error: orderError } = await supabase.from('orders').insert([{
        id: orderId,
        user_email: userEmail || null,
        customer_name: customerName || (userEmail ? userEmail.split('@')[0] : 'Guest'),
        total: Number(total),
        status: ORDER_STATUSES.PROCESSING,
        shipping_address: address
      }]).select();
      if (orderError) throw new Error(orderError.message);

      const orderItems = items.map(item => ({
        order_id: orderId,
        product_id: item.id,
        name: item.name,
        price: Number(item.price) || 0,
        quantity: item.quantity || 1,
        specs: item.specs || null
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
      if (itemsError) throw new Error(itemsError.message);

      return { ...orderResult[0], items };
    }

    await new Promise(resolve => setTimeout(resolve, 400));

    const newOrder = {
      id: orderId,
      date: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      status: ORDER_STATUSES.PROCESSING,
      total: Number(total),
      items: items.map(item => ({
        id: item.id,
        name: item.name,
        price: Number(item.price) || 0,
        quantity: item.quantity || 1,
        imageUrl: item.imageUrl || null,
        specs: item.specs || null
      })),
      shippingAddress: address,
      customerEmail: userEmail || null,
      customerName: customerName || (userEmail ? userEmail.split('@')[0] : 'Guest')
    };

    const orders = readOrders();
    orders.unshift(newOrder);
    writeOrders(orders);

    return newOrder;
  },

  // Get orders for a specific user (customer order history).
  getUserOrders: async (userEmail) => {
    if (!userEmail) return [];
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('orders').select('*, order_items(*)').eq('user_email', userEmail);
      if (error) throw new Error(error.message);
      return data.map(mapSupabaseOrder);
    }
    await new Promise(resolve => setTimeout(resolve, 150));
    return readOrders().filter(o => o.customerEmail === userEmail);
  },

  // Get a single order by ID.
  getOrderById: async (orderId) => {
    if (!orderId) {
      return Promise.reject(new Error('Order ID is required'));
    }
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('orders').select('*, order_items(*)').eq('id', orderId).single();
      if (error) throw new Error(error.message);
      return mapSupabaseOrder(data);
    }
    await new Promise(resolve => setTimeout(resolve, 100));
    const order = readOrders().find(o => o.id === orderId);
    if (!order) {
      return Promise.reject(new Error(`Order not found: ${orderId}`));
    }
    return order;
  },

  // Update order status (admin) — persisted to the shared store.
  updateOrderStatus: async (orderId, status) => {
    const validStatuses = Object.values(ORDER_STATUSES);
    if (!validStatuses.includes(status)) {
      return Promise.reject(new Error(`Invalid status: ${status}`));
    }

    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('orders').update({ status }).eq('id', orderId).select('*, order_items(*)');
      if (error) throw new Error(error.message);
      return mapSupabaseOrder(data[0]);
    }

    await new Promise(resolve => setTimeout(resolve, 200));

    const orders = readOrders();
    const index = orders.findIndex(o => o.id === orderId);
    if (index === -1) {
      return Promise.reject(new Error(`Order not found: ${orderId}`));
    }

    orders[index] = { ...orders[index], status };
    writeOrders(orders);

    return orders[index];
  },

  // Get all orders (admin).
  getAllOrders: async () => {
    if (!API_CONFIG.USE_MOCK_DATA) {
      const { data, error } = await supabase.from('orders').select('*, order_items(*)').order('"createdAt"', { ascending: false });
      if (error) throw new Error(error.message);
      return data.map(mapSupabaseOrder);
    }
    await new Promise(resolve => setTimeout(resolve, 200));
    return readOrders();
  }
};
