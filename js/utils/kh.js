import { el } from "./dom.js";

/**
 * Khmer companion text for an English label. By default it sits on its own
 * line under the English; `inline` keeps it on the same line (buttons, pills).
 */
export function kh(text, { inline = false } = {}) {
  return el("span", { class: inline ? "kh kh--inline" : "kh", lang: "km" }, text);
}
