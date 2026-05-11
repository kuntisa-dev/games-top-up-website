/**
 * Tiny reactive store backed by localStorage. No external deps.
 *
 * The store holds:
 *  - cart    : array of line items
 *  - orders  : history of completed orders
 *  - theme   : "dark" | "light"
 *  - lastCheckout : pending order being checked out
 */

import { uid } from "./utils/id.js";

const KEY = "topup-website:v1";

const DEFAULT_STATE = {
  cart: [],
  orders: [],
  theme: "dark",
  lastCheckout: null,
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore quota errors */
  }
}

const state = load();
const listeners = new Set();

function notify() {
  save(state);
  for (const listener of listeners) listener(state);
}

export function getState() {
  return state;
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  notify();
}

export function toggleTheme() {
  setTheme(state.theme === "dark" ? "light" : "dark");
}

/**
 * Add a denomination to the cart. If the same product + denomination already
 * exists, increment its quantity instead of duplicating the line.
 */
export function addToCart(item) {
  const existing = state.cart.find(
    (line) =>
      line.productId === item.productId &&
      line.denominationAmount === item.denominationAmount &&
      JSON.stringify(line.fields || {}) === JSON.stringify(item.fields || {}),
  );
  if (existing) {
    existing.quantity += item.quantity || 1;
  } else {
    state.cart.push({
      id: uid(),
      productId: item.productId,
      productName: item.productName,
      productIcon: item.productIcon,
      denominationAmount: item.denominationAmount,
      denominationLabel: item.denominationLabel,
      unitPrice: Number(item.unitPrice),
      quantity: item.quantity || 1,
      fields: item.fields || {},
    });
  }
  notify();
}

export function removeFromCart(lineId) {
  state.cart = state.cart.filter((line) => line.id !== lineId);
  notify();
}

export function updateQuantity(lineId, quantity) {
  const line = state.cart.find((l) => l.id === lineId);
  if (!line) return;
  line.quantity = Math.max(1, Number(quantity) || 1);
  notify();
}

export function clearCart() {
  state.cart = [];
  notify();
}

export function cartSubtotal() {
  return state.cart.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
}

export function cartCount() {
  return state.cart.reduce((sum, line) => sum + line.quantity, 0);
}

const FEE_RATE = 0.02; // 2% service fee

export function cartTotals() {
  const subtotal = cartSubtotal();
  const fee = subtotal * FEE_RATE;
  const total = subtotal + fee;
  return { subtotal, fee, total };
}

export function setLastCheckout(payload) {
  state.lastCheckout = payload;
  notify();
}

/**
 * Finalize an order: snapshot cart + fields + totals, push to history,
 * clear the cart. Returns the saved order.
 */
export function placeOrder({ paymentMethodId, contact }) {
  const { subtotal, fee, total } = cartTotals();
  const order = {
    id: state.lastCheckout?.txnId || `TXN-${Date.now()}`,
    createdAt: Date.now(),
    items: state.cart.map((line) => ({ ...line })),
    subtotal,
    fee,
    total,
    paymentMethodId,
    contact,
    status: "success",
  };
  state.orders.unshift(order);
  state.cart = [];
  state.lastCheckout = null;
  notify();
  return order;
}

export function getOrderById(id) {
  return state.orders.find((o) => o.id === id) || null;
}

// Apply initial theme on load
document.documentElement.setAttribute("data-theme", state.theme);
