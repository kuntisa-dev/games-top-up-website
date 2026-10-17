/**
 * Tiny reactive store backed by localStorage. No external deps.
 *
 * The store holds:
 *  - orders  : history of completed orders
 *  - theme   : "dark" | "light"
 *  - lastCheckout : pending order being checked out
 */

import { txnId, uid } from "./utils/id.js";

const KEY = "topup-website:v1";

const DEFAULT_STATE = {
  orders: [],
  theme: "dark",
  lastCheckout: null,
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_STATE };
    // Drop the old `cart` key saved by earlier versions of the site.
    const { cart, ...parsed } = JSON.parse(raw);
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

const FEE_RATE = 0.02; // 2% service fee

/** Subtotal, service fee and total for any list of line items. */
export function totalsFor(items) {
  const subtotal = items.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  const fee = subtotal * FEE_RATE;
  return { subtotal, fee, total: subtotal + fee };
}

/** Begin a payment for the given items. */
export function startCheckout({ items, contact = {} }) {
  state.lastCheckout = {
    txnId: txnId(),
    items: items.map((line) => ({ ...line })),
    contact,
    paymentMethodId: "khqr",
  };
  notify();
  return state.lastCheckout;
}

/** Build an order line item. */
export function lineItem(item) {
  return {
    id: uid(),
    productId: item.productId,
    productName: item.productName,
    productIcon: item.productIcon,
    denominationAmount: item.denominationAmount,
    denominationLabel: item.denominationLabel,
    unitPrice: Number(item.unitPrice),
    quantity: item.quantity || 1,
    fields: item.fields || {},
    playerName: item.playerName || "",
  };
}

/**
 * Finalize the current checkout: snapshot items + totals into history.
 * Returns the saved order.
 */
export function placeOrder() {
  const session = state.lastCheckout;
  const items = session.items;
  const order = {
    id: session.txnId,
    createdAt: Date.now(),
    items: items.map((line) => ({ ...line })),
    ...totalsFor(items),
    paymentMethodId: session.paymentMethodId,
    contact: session.contact,
    status: "success",
  };
  state.orders.unshift(order);
  state.lastCheckout = null;
  notify();
  keepHistory();
  return order;
}

/**
 * Ask the browser to treat our saved data (order history) as important so it
 * isn't cleared automatically when the phone runs low on space. Chrome and
 * Safari decide silently; it's a no-op where unsupported.
 */
function keepHistory() {
  try {
    navigator.storage?.persist?.().catch(() => {});
  } catch {
    /* ignore */
  }
}

/** Account fields (Player ID, Zone ID…) used in the latest order for a game, or null. */
export function lastAccountFor(productId) {
  for (const order of state.orders) {
    const line = order.items.find((l) => l.productId === productId);
    if (line && line.fields) return line.fields;
  }
  return null;
}

export function getOrderById(id) {
  return state.orders.find((o) => o.id === id) || null;
}

// Apply initial theme on load
document.documentElement.setAttribute("data-theme", state.theme);
