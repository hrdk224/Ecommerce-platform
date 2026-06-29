// DEPRECATED: products now live in a single source of truth at src/data/products.js.
// This file re-exports from there so any old imports keep working without divergence.
export { PRODUCTS, DEFAULT_PRODUCTS, persistProducts, getProductById } from '../../data/products.js';
