import { el } from "../utils/dom.js";
import { icon } from "../utils/icons.js";
import { getOrderById } from "../store.js";
import { paymentMethods } from "../data/products.js";
import { longDate, money } from "../utils/format.js";
import { toast } from "../components/toast.js";
import { launchConfetti } from "../components/confetti.js";
import { kh } from "../utils/kh.js";

function paymentLabel(id) {
  return paymentMethods.find((p) => p.id === id)?.name || id;
}

export function renderReceipt(params, query = {}) {
  const order = getOrderById(params.id);
  if (!order) {
    return el("div", { class: "empty-state" }, [
      el("div", { class: "empty-state__icon" }, icon("receipt", 32)),
      el("div", { class: "empty-state__title" }, ["Receipt not found", kh("រកមិនឃើញវិក្កយបត្រ")]),
      el("a", { class: "btn btn--primary", href: "#/orders" }, ["View your orders", kh("មើលការបញ្ជាទិញ", { inline: true })]),
    ]);
  }

  const celebrationKey = `topup-confetti:${order.id}`;
  if (query.celebrate === "1" && sessionStorage.getItem(celebrationKey) !== "played") {
    sessionStorage.setItem(celebrationKey, "played");
    setTimeout(launchConfetti, 120);
  }

  const rows = [
    [["Date", "កាលបរិច្ឆេទ"], longDate(order.createdAt)],
    [["Payment", "ការបង់ប្រាក់"], paymentLabel(order.paymentMethodId)],
    order.items[0]?.playerName ? [["Player", "អ្នកលេង"], order.items[0].playerName] : null,
    order.contact?.phone ? [["Phone", "ទូរស័ព្ទ"], order.contact.phone] : null,
    order.contact?.email ? [["Email", "អ៊ីមែល"], order.contact.email] : null,
    [["Items", "ចំនួនទំនិញ"], order.items.reduce((s, i) => s + i.quantity, 0).toString()],
    [["Subtotal", "សរុបរង"], money(order.subtotal)],
    [["Service fee", "ថ្លៃសេវា"], money(order.fee)],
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
      el("div", { class: "receipt__success-icon", "aria-hidden": "true" }, icon("check-circle", 36)),
      el("h1", { class: "receipt__title" }, ["Payment successful", kh("ការបង់ប្រាក់បានជោគជ័យ")]),
      el("p", { class: "receipt__sub" }, ["Your top-up has been delivered.", kh("ការបញ្ចូលរបស់អ្នកត្រូវបានបញ្ជូនរួចរាល់។")]),

      el("div", { class: "receipt__txn" }, order.id),

      el(
        "div",
        { class: "receipt__rows" },
        rows.map(([[k, km], v]) =>
          el("div", { class: "receipt__row" }, [
            el("span", { class: "label" }, [k, kh(km, { inline: true })]),
            el("span", { class: "value" }, v),
          ]),
        ),
      ),

      el(
        "div",
        { class: "receipt__items" },
        order.items.map((line) =>
          el("div", { class: "receipt__item" }, [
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
        el("span", {}, ["Paid", kh("បានបង់", { inline: true })]),
        el("span", {}, money(order.total)),
      ]),

      el("div", { class: "receipt__actions" }, [
        el(
          "button",
          {
            class: "btn btn--primary",
            title: "Copy Transaction ID",
            "aria-label": "Copy Transaction ID",
            onclick: () => {
              if (navigator.clipboard) {
                navigator.clipboard.writeText(order.id).then(() => {
                  toast("Transaction ID copied · បានចម្លងលេខប្រតិបត្តិការ", { variant: "success" });
                });
              }
            },
          },
          [el("i", { class: "bi bi-copy", "aria-hidden": "true" }), el("span", { lang: "km" }, "ចម្លងលេខ")],
        ),
        el("a", { class: "btn btn--outline", href: "#/orders", title: "View all orders", "aria-label": "View all orders" }, [
          el("i", { class: "bi bi-receipt", "aria-hidden": "true" }),
          el("span", { lang: "km" }, "ការបញ្ជាទិញ"),
        ]),
        el("a", { class: "btn btn--ghost", href: "#/category/all", title: "Buy more", "aria-label": "Buy more" }, [
          el("i", { class: "bi bi-cart-plus", "aria-hidden": "true" }),
          el("span", { lang: "km" }, "ទិញបន្ថែម"),
        ]),
      ]),
    ]),
  ]);
}
