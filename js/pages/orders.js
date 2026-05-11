import { el } from "../utils/dom.js";
import { getState } from "../store.js";
import { longDate, money, timeAgo } from "../utils/format.js";
import { paymentMethods } from "../data/products.js";

function paymentLabel(id) {
  return paymentMethods.find((p) => p.id === id)?.name || id;
}

export function renderOrders() {
  const state = getState();
  const orders = state.orders;

  if (orders.length === 0) {
    return el("div", {}, [
      el("h1", { class: "section__title", style: { marginBottom: "8px" } }, "Order history"),
      el("p", { class: "muted", style: { marginBottom: "24px" } }, "Track your past top-ups here."),
      el("div", { class: "empty-state" }, [
        el("div", { class: "empty-state__icon" }, "📜"),
        el("div", { class: "empty-state__title" }, "No orders yet"),
        el("p", {}, "Your completed top-ups will appear here."),
        el("a", { class: "btn btn--primary", href: "#/category/all" }, "Browse catalog"),
      ]),
    ]);
  }

  return el("div", {}, [
    el("h1", { class: "section__title", style: { marginBottom: "8px" } }, "Order history"),
    el(
      "p",
      { class: "muted", style: { marginBottom: "24px" } },
      `${orders.length} order${orders.length === 1 ? "" : "s"} · stored locally on this device`,
    ),
    el(
      "div",
      { style: { overflowX: "auto" } },
      el("table", { class: "orders-table" }, [
        el("thead", {}, [
          el("tr", {}, [
            el("th", {}, "Transaction"),
            el("th", {}, "Items"),
            el("th", {}, "Payment"),
            el("th", {}, "Total"),
            el("th", {}, "When"),
            el("th", {}, "Status"),
            el("th", {}, ""),
          ]),
        ]),
        el(
          "tbody",
          {},
          orders.map((order) =>
            el("tr", {}, [
              el(
                "td",
                {},
                el("span", { class: "mono", title: order.id, style: { fontSize: "12px" } }, order.id),
              ),
              el(
                "td",
                {},
                order.items
                  .map((line) => `${line.quantity}× ${line.productName} ${line.denominationLabel}`)
                  .join(", "),
              ),
              el("td", {}, paymentLabel(order.paymentMethodId)),
              el("td", {}, money(order.total)),
              el("td", { title: longDate(order.createdAt) }, timeAgo(order.createdAt)),
              el(
                "td",
                {},
                el("span", { class: `status-pill status-pill--${order.status === "success" ? "success" : "pending"}` }, order.status),
              ),
              el(
                "td",
                {},
                el("a", { class: "btn btn--ghost", href: `#/receipt/${order.id}` }, "View"),
              ),
            ]),
          ),
        ),
      ]),
    ),
  ]);
}
