import { el } from "../utils/dom.js";
import { categories, products, startingPrice } from "../data/products.js";
import { money } from "../utils/format.js";

function hero() {
  return el("section", { class: "hero" }, [
    el("div", {}, [
      el("span", { class: "hero__eyebrow" }, "All systems online — instant delivery"),
      el("h1", { class: "hero__title", html: "Game credits, <em>delivered in seconds.</em>" }),
      el(
        "p",
        { class: "hero__subtitle" },
        "Top up Mobile Legends Diamonds, PUBG UC, Free Fire Diamonds, Genshin Crystals and more. Lowest prices, secure checkout, 24/7 fulfillment.",
      ),
      el("div", { class: "hero__cta" }, [
        el("a", { class: "btn btn--primary btn--lg", href: "#/category/all" }, "Browse catalog"),
        el("a", { class: "btn btn--outline btn--lg", href: "#/about" }, "How it works"),
      ]),
      el("div", { class: "hero__stats" }, [
        el("div", {}, [
          el("div", { class: "hero__stat-value" }, "1.2M+"),
          el("div", { class: "hero__stat-label" }, "Orders processed"),
        ]),
        el("div", {}, [
          el("div", { class: "hero__stat-value" }, "9 sec"),
          el("div", { class: "hero__stat-label" }, "Avg delivery time"),
        ]),
        el("div", {}, [
          el("div", { class: "hero__stat-value" }, "4.9★"),
          el("div", { class: "hero__stat-label" }, "User rating"),
        ]),
      ]),
    ]),
    el("div", { class: "hero__art", "aria-hidden": "true" }, [
      el("div", { class: "hero__art-icons" }, [
        el("div", { class: "hero__art-icon" }, "💎"),
        el("div", { class: "hero__art-icon" }, "🔫"),
        el("div", { class: "hero__art-icon" }, "💠"),
        el("div", { class: "hero__art-icon" }, "🌌"),
        el("div", { class: "hero__art-icon" }, "🪖"),
        el("div", { class: "hero__art-icon" }, "🟥"),
      ]),
    ]),
  ]);
}

function categoryGrid() {
  return el("section", { class: "section" }, [
    el("div", { class: "section__header" }, [
      el("div", {}, [
        el("h2", { class: "section__title" }, "Shop by category"),
        el("p", { class: "section__subtitle" }, "Find your game in seconds."),
      ]),
      el("a", { class: "btn btn--ghost", href: "#/category/all" }, "View all"),
    ]),
    el(
      "div",
      { class: "category-grid" },
      categories.map((c) =>
        el(
          "a",
          { class: "category-card", href: `#/category/${c.id}` },
          [
            el("div", { class: "category-card__icon" }, c.icon),
            el("div", { class: "category-card__title" }, c.name),
            el("div", { class: "category-card__meta" }, c.description),
          ],
        ),
      ),
    ),
  ]);
}

function trending() {
  const top = products
    .filter((p) => (p.badges || []).includes("hot"))
    .slice(0, 4);
  return el("section", { class: "section" }, [
    el("div", { class: "section__header" }, [
      el("div", {}, [
        el("h2", { class: "section__title" }, "Trending now"),
        el("p", { class: "section__subtitle" }, "What players are buying this week."),
      ]),
    ]),
    el(
      "div",
      { class: "product-grid" },
      top.map((p) =>
        el(
          "a",
          { class: "product-card", href: `#/product/${p.id}` },
          [
            el(
              "div",
              { class: `product-card__art product-card__art--${p.art}` },
              p.icon,
            ),
            el(
              "div",
              { class: "product-card__badges" },
              (p.badges || []).map((b) =>
                el("span", { class: `badge badge--${b}` }, b.toUpperCase()),
              ),
            ),
            el("div", { class: "product-card__title" }, p.short),
            el("div", { class: "product-card__meta" }, p.publisher),
            el("div", { class: "product-card__price" }, [
              el("span", { class: "product-card__price-from" }, "from"),
              el("span", { class: "product-card__price-value" }, money(startingPrice(p))),
            ]),
          ],
        ),
      ),
    ),
  ]);
}

export function renderHome() {
  return el("div", {}, [hero(), categoryGrid(), trending()]);
}
