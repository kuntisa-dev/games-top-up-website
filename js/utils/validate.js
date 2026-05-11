/**
 * Validation helpers for the checkout form.
 *
 * Each validator returns `null` on success or a human-readable error string.
 */

const PHONE_GENERIC = /^\+?\d[\d\s-]{6,14}\d$/;

export function validatePhone(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return "Phone number is required";
  if (!PHONE_GENERIC.test(trimmed)) return "Enter a valid phone number";
  return null;
}

export function validateGameId(value, fmt) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return "Player ID is required";
  if (fmt && fmt.pattern) {
    const re = new RegExp(fmt.pattern);
    if (!re.test(trimmed)) return fmt.message || "Invalid Player ID format";
  } else if (!/^[A-Za-z0-9()_\-#]{3,32}$/.test(trimmed)) {
    return "Use 3–32 letters, digits, or - _ ( ) #";
  }
  return null;
}

export function validateEmail(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return "Enter a valid email";
  }
  return null;
}

export function validateRequired(value, label = "This field") {
  if (!String(value || "").trim()) return `${label} is required`;
  return null;
}
