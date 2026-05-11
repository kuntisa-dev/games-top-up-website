import { $, el, mount, trapFocus } from "../utils/dom.js";
import { money } from "../utils/format.js";
import {
  getState,
  subscribe,
  removeFromCart,
  updateQuantity,
  clearCart,
  cartTotals,
  cartCount,
} from "../store.js";
import { navigate } from "../router.js";
import { toast } from "./toast.js";

let releaseTrap = null;

function emptyState() {
  return el("div", { class: "empty-state" }, [
    el("div", { class: "empty-state__icon" }, "🛒"),
    el("div", { class: "empty-state__title" }, "Your cart is empty"),
    el("p", {}, "Browse the catalog to add some game credits."),
    el("a", { class: "btn btn--primary", href: "#/category/all" }, "Browse catalog"),
  ]);
}

function lineRow(line) {
  return el("article", { class: "cart-item" }, [
    el("div", { class: "cart-item__art" }, line.productIcon || "🎮"),
    el("div", {}, [
      el("div", { class: "cart-item__title" }, line.productName),
      el("div", { class: "cart-item__meta" }, line.denominationLabel),
      el("div", { class: "cart-item__meta mono" }, line.fields?.userId || "—"),
      el(
        "div",
        { style: { marginTop: "8px", display: "flex", alignItems: "center", gap: "8px" } },
        [
          el(
            "button",
            {
              class: "icon-btn",
              style: { width: "28px", height: "28px" },
              "aria-label": "Decrease quantity",
              onclick: () => updateQuantity(line.id, line.quantity - 1),
            },
            "−",
          ),
          el("span", { class: "mono", style: { minWidth: "20px", textAlign: "center" } }, String(line.quantity)),
          el(
            "button",
            {
              class: "icon-btn",
              style: { width: "28px", height: "28px" },
              "aria-label": "Increase quantity",
              onclick: () => updateQuantity(line.id, line.quantity + 1),
            },
            "+",
          ),
          el(
            "button",
            {
              class: "cart-item__remove",
              type: "button",
              onclick: () => removeFromCart(line.id),
            },
            "Remove",
          ),
        ],
      ),
    ]),
    el("div", { class: "cart-item__price" }, money(line.unitPrice * line.quantity)),
  ]);
}

function render() {
  const body = $("#cart-body");
  const footer = $("#cart-footer");
  const badge = $("#cart-badge");
  const cartBtn = $("#cart-btn");
  if (!body || !footer) return;
  const state = getState();
  const count = cartCount();

  if (badge) {
    if (count > 0) {
      badge.hidden = false;
      badge.textContent = String(count);
    } else {
      badge.hidden = true;
    }
  }
  if (cartBtn) {
    cartBtn.setAttribute("aria-label", count ? `Open cart (${count} items)` : "Open cart");
  }

  if (state.cart.length === 0) {
    mount(body, emptyState());
    mount(footer);
    return;
  }

  mount(body, ...state.cart.map(lineRow));

  const { subtotal, fee, total } = cartTotals();
  mount(
    footer,
    el("div", { class: "summary-card" }, [
      el("div", { class: "summary-row" }, [el("span", {}, "Subtotal"), el("span", {}, money(subtotal))]),
      el("div", { class: "summary-row" }, [
        el("span", {}, "Service fee (2%)"),
        el("span", {}, money(fee)),
      ]),
      el("div", { class: "summary-row summary-row--total" }, [
        el("span", {}, "Total"),
        el("span", {}, money(total)),
      ]),
    ]),
    el(
      "button",
      {
        class: "btn btn--primary btn--lg btn--full",
        onclick: () => {
          close();
          navigate("/checkout");
        },
      },
      `Checkout · ${money(total)}`,
    ),
    el(
      "button",
      {
        class: "btn btn--outline btn--full",
        onclick: () => {
          clearCart();
          toast("Cart cleared", { variant: "info" });
        },
      },
      "Clear cart",
    ),
  );
}

export function open() {
  const drawer = $("#cart-drawer");
  if (!drawer) return;
  drawer.setAttribute("aria-hidden", "false");
  $("#cart-btn")?.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  releaseTrap?.();
  releaseTrap = trapFocus(drawer);
  setTimeout(() => $("#cart-close")?.focus(), 50);
}

export function close() {
  const drawer = $("#cart-drawer");
  if (!drawer) return;
  drawer.setAttribute("aria-hidden", "true");
  $("#cart-btn")?.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  releaseTrap?.();
  releaseTrap = null;
}

export function setupCartDrawer() {
  $("#cart-btn")?.addEventListener("click", open);
  $("#cart-close")?.addEventListener("click", close);
  $("#cart-backdrop")?.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $("#cart-drawer")?.getAttribute("aria-hidden") === "false") {
      close();
    }
  });
  subscribe(render);
  render();
}
