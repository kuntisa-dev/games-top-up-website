import { el } from "../utils/dom.js";
import { getOrderById } from "../store.js";
import { paymentMethods } from "../data/products.js";
import { longDate, money } from "../utils/format.js";
import { toast } from "../components/toast.js";

function paymentLabel(id) {
  return paymentMethods.find((p) => p.id === id)?.name || id;
}

export function renderReceipt(params) {
  const order = getOrderById(params.id);
  if (!order) {
    return el("div", { class: "empty-state" }, [
      el("div", { class: "empty-state__icon" }, "🧾"),
      el("div", { class: "empty-state__title" }, "Receipt not found"),
      el("a", { class: "btn btn--primary", href: "#/orders" }, "View your orders"),
    ]);
  }

  const rows = [
    ["Date", longDate(order.createdAt)],
    ["Payment", paymentLabel(order.paymentMethodId)],
    ["Phone", order.contact?.phone || "—"],
    order.contact?.email ? ["Email", order.contact.email] : null,
    ["Items", order.items.reduce((s, i) => s + i.quantity, 0).toString()],
    ["Subtotal", money(order.subtotal)],
    ["Service fee", money(order.fee)],
  ].filter(Boolean);

  return el("div", {}, [
    el("nav", { class: "breadcrumb" }, [
      el("a", { href: "#/" }, "Home"),
      el("span", { class: "breadcrumb__sep" }, "›"),
      el("a", { href: "#/orders" }, "Orders"),
      el("span", { class: "breadcrumb__sep" }, "›"),
      el("span", {}, "Receipt"),
    ]),
    el("article", { class: "receipt" }, [
      el("div", { class: "receipt__success-icon", "aria-hidden": "true" }, "✓"),
      el("h1", { class: "receipt__title" }, "Payment successful"),
      el("p", { class: "receipt__sub" }, "Your top-up has been delivered."),

      el("div", { class: "receipt__txn" }, order.id),

      el(
        "div",
        { class: "receipt__rows" },
        rows.map(([k, v]) =>
          el("div", { class: "receipt__row" }, [
            el("span", { class: "label" }, k),
            el("span", { class: "value" }, v),
          ]),
        ),
      ),

      el(
        "div",
        { class: "summary-card", style: { padding: "16px", marginBottom: "16px" } },
        order.items.map((line) =>
          el("div", { class: "summary-row" }, [
            el("span", {}, [
              el("strong", {}, `${line.quantity}× `),
              line.productName,
              el("span", { class: "muted" }, ` · ${line.denominationLabel}`),
            ]),
            el("span", {}, money(line.unitPrice * line.quantity)),
          ]),
        ),
      ),

      el("div", { class: "summary-row summary-row--total", style: { marginBottom: "20px" } }, [
        el("span", {}, "Paid"),
        el("span", {}, money(order.total)),
      ]),

      el("div", { class: "receipt__actions" }, [
        el(
          "button",
          {
            class: "btn btn--primary",
            onclick: () => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(order.id).then(() => {
                  toast("Transaction ID copied", { variant: "success" });
                });
              }
            },
          },
          "Copy Transaction ID",
        ),
        el("a", { class: "btn btn--outline", href: "#/orders" }, "View all orders"),
        el("a", { class: "btn btn--ghost", href: "#/category/all" }, "Buy more"),
      ]),
    ]),
  ]);
}
