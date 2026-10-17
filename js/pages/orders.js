import { el } from "../utils/dom.js";
import { icon } from "../utils/icons.js";
import { getState } from "../store.js";
import { longDate, money, timeAgo } from "../utils/format.js";
import { paymentMethods } from "../data/products.js";
import { kh } from "../utils/kh.js";

function paymentLabel(id) {
  return paymentMethods.find((p) => p.id === id)?.name || id;
}

export function renderOrders() {
  const state = getState();
  const orders = state.orders;

  if (orders.length === 0) {
    return el("div", {}, [
      el("h1", { class: "section__title", style: { marginBottom: "8px" } }, ["Order history", kh("ប្រវត្តិការបញ្ជាទិញ")]),
      el("p", { class: "muted", style: { marginBottom: "24px" } }, [
        "Track your past top-ups here.",
        kh("តាមដានការបញ្ចូលពីមុនរបស់អ្នកនៅទីនេះ។"),
      ]),
      el("div", { class: "empty-state" }, [
        el("div", { class: "empty-state__icon" }, icon("file-text", 32)),
        el("div", { class: "empty-state__title" }, ["No orders yet", kh("មិនទាន់មានការបញ្ជាទិញនៅឡើយទេ")]),
        el("p", {}, ["Your completed top-ups will appear here.", kh("ការបញ្ចូលដែលបានបញ្ចប់នឹងបង្ហាញនៅទីនេះ។")]),
        el("a", { class: "btn btn--primary", href: "#/category/all" }, ["Browse catalog", kh("មើលហ្គេមទាំងអស់", { inline: true })]),
      ]),
    ]);
  }

  return el("div", {}, [
    el("h1", { class: "section__title", style: { marginBottom: "8px" } }, ["Order history", kh("ប្រវត្តិការបញ្ជាទិញ")]),
    el(
      "p",
      { class: "muted", style: { marginBottom: "24px" } },
      [
        `${orders.length} order${orders.length === 1 ? "" : "s"} · stored locally on this device`,
        kh(`ការបញ្ជាទិញ ${orders.length} · រក្សាទុកនៅលើឧបករណ៍នេះ`),
      ],
    ),
    el(
      "div",
      { style: { overflowX: "auto" } },
      el("table", { class: "orders-table" }, [
        el("thead", {}, [
          el("tr", {}, [
            el("th", {}, ["Transaction", kh("ប្រតិបត្តិការ")]),
            el("th", {}, ["Items", kh("ទំនិញ")]),
            el("th", {}, ["Payment", kh("ការបង់ប្រាក់")]),
            el("th", {}, ["Total", kh("សរុប")]),
            el("th", {}, ["When", kh("ពេលវេលា")]),
            el("th", {}, ["Status", kh("ស្ថានភាព")]),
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
                { "data-label": "Transaction" },
                el("span", { class: "mono", title: order.id, style: { fontSize: "12px" } }, order.id),
              ),
              el(
                "td",
                { class: "orders-table__items", "data-label": "Items" },
                order.items
                  .map((line) => `${line.quantity}× ${line.productName} ${line.denominationLabel}`)
                  .join(", "),
              ),
              el("td", { "data-label": "Payment" }, paymentLabel(order.paymentMethodId)),
              el("td", { "data-label": "Total" }, money(order.total)),
              el("td", { title: longDate(order.createdAt), "data-label": "When" }, timeAgo(order.createdAt)),
              el(
                "td",
                { "data-label": "Status" },
                el("span", { class: `status-pill status-pill--${order.status === "success" ? "success" : "pending"}` }, [
                  order.status,
                  kh(order.status === "success" ? "ជោគជ័យ" : "កំពុងរង់ចាំ", { inline: true }),
                ]),
              ),
              el(
                "td",
                { class: "orders-table__action" },
                el("a", { class: "btn btn--ghost", href: `#/receipt/${order.id}` }, ["View", kh("មើល", { inline: true })]),
              ),
            ]),
          ),
        ),
      ]),
    ),
  ]);
}
