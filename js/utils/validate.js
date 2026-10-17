/**
 * Validation helpers for the game account form.
 *
 * Each validator returns `null` on success or a human-readable error string.
 */

export function validateGameId(value, fmt) {
  const trimmed = String(value || "").trim();
  if (!trimmed) return "Player ID is required · សូមបញ្ចូលលេខសម្គាល់អ្នកលេង";
  if (fmt && fmt.pattern) {
    const re = new RegExp(fmt.pattern);
    if (!re.test(trimmed)) return `${fmt.message || "Invalid Player ID format"} · ទម្រង់មិនត្រឹមត្រូវ`;
  } else if (!/^[A-Za-z0-9()_\-#]{3,32}$/.test(trimmed)) {
    return "Use 3–32 letters, digits, or - _ ( ) # · ទម្រង់មិនត្រឹមត្រូវ";
  }
  return null;
}

export function validateRequired(value, label = "This field") {
  if (!String(value || "").trim()) return `${label} is required · សូមបំពេញព័ត៌មាននេះ`;
  return null;
}
