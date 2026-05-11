import { el } from "../utils/dom.js";

const STACK_ID = "toast-stack";

export function toast(message, { variant = "info", duration = 2600 } = {}) {
  const stack = document.getElementById(STACK_ID);
  if (!stack) return;
  const node = el("div", { class: `toast toast--${variant}`, role: "status" }, [message]);
  stack.append(node);
  setTimeout(() => {
    node.style.transition = "opacity 0.2s, transform 0.2s";
    node.style.opacity = "0";
    node.style.transform = "translateY(6px)";
    setTimeout(() => node.remove(), 220);
  }, duration);
}
