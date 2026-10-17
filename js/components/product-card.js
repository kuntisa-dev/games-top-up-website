import { el } from "../utils/dom.js";
import { icon } from "../utils/icons.js";
import { startingPrice } from "../data/products.js";
import { money } from "../utils/format.js";
import { kh } from "../utils/kh.js";

/** Catalog card for a product — shared by the home and category pages. */
export function productCard(p) {
  const artContent = p.thumbnail
    ? el("img", { src: p.thumbnail, alt: "", loading: "lazy", class: "product-card__thumb" })
    : icon(p.icon, 40);

  return el(
    "a",
    { class: "product-card", href: `#/product/${p.id}`, "aria-label": `${p.name}, from ${money(startingPrice(p))}` },
    [
      el("div", { class: `product-card__art product-card__art--${p.art}` }, artContent),
      el(
        "div",
        { class: "product-card__badges" },
        (p.badges || []).map((b) =>
          el("span", { class: `badge badge--${b}` }, b === "hot" ? [icon("flame", 12), "Hot", kh("ពេញនិយម", { inline: true })] : ["New", kh("ថ្មី", { inline: true })]),
        ),
      ),
      el("div", { class: "product-card__body" }, [
        el("div", { class: "product-card__title" }, p.short),
        el("div", { class: "product-card__meta" }, p.publisher),
        el("div", { class: "product-card__price" }, [
          el("span", {}, [
            el("span", { class: "product-card__price-from" }, "from · ចាប់ពី "),
            el("span", { class: "product-card__price-value" }, money(startingPrice(p))),
          ]),
          el("span", { class: "product-card__go", "aria-hidden": "true" }, icon("arrow-right", 16)),
        ]),
      ]),
    ],
  );
}
