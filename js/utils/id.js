/** Generate a short, prefixed, mostly-unique transaction id. */
export function txnId(prefix = "TXN") {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `${prefix}-${ts}-${rand}`;
}

/** Generate a v4-ish UUID for order line items. */
export function uid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return "uid-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
}
