import { el } from "../utils/dom.js";
import {
  categories,
  getCategoryById,
  productsInCategory,
  startingPrice,
} from "../data/products.js";
import { money } from "../utils/format.js";
import { debounce } from "../utils/dom.js";

function breadcrumb(category) {
  return el("nav", { class: "breadcrumb", "aria-label": "Breadcrumb" }, [
    el("a", { href: "#/" }, "Home"),
    el("span", { class: "breadcrumb__sep" }, "›"),
    el("a", { href: "#/category/all" }, "Catalog"),
    category ? el("span", { class: "breadcrumb__sep" }, "›") : null,
    category ? el("span", {}, category.name) : null,
  ]);
}

function productCard(p) {
  return el(
    "a",
    { class: "product-card", href: `#/product/${p.id}` },
    [
      el("div", { class: `product-card__art product-card__art--${p.art}` }, p.icon),
      el(
        "div",
        { class: "product-card__badges" },
        (p.badges || []).map((b) => el("span", { class: `badge badge--${b}` }, b.toUpperCase())),
      ),
      el("div", { class: "product-card__title" }, p.short),
      el("div", { class: "product-card__meta" }, p.publisher),
      el("div", { class: "product-card__price" }, [
        el("span", { class: "product-card__price-from" }, "from"),
        el("span", { class: "product-card__price-value" }, money(startingPrice(p))),
      ]),
    ],
  );
}

export function renderCategory(params, query) {
  const categoryId = params.id || "all";
  const category = categoryId === "all" ? null : getCategoryById(categoryId);
  const initialQuery = (query && query.q) || "";

  const allProducts = productsInCategory(categoryId);
  let currentQuery = initialQuery;
  let currentSort = (query && query.sort) || "popular";

  const gridEl = el("div", { class: "product-grid" });

  function applyFilters() {
    const q = currentQuery.trim().toLowerCase();
    let list = allProducts.slice();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.short.toLowerCase().includes(q) ||
          (p.publisher || "").toLowerCase().includes(q),
      );
    }
    if (currentSort === "price-asc") {
      list.sort((a, b) => startingPrice(a) - startingPrice(b));
    } else if (currentSort === "price-desc") {
      list.sort((a, b) => startingPrice(b) - startingPrice(a));
    } else if (currentSort === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // popular = bring hot/new badges first
      list.sort((a, b) => {
        const aHot = (a.badges || []).includes("hot") ? 0 : 1;
        const bHot = (b.badges || []).includes("hot") ? 0 : 1;
        return aHot - bHot;
      });
    }
    gridEl.replaceChildren();
    if (list.length === 0) {
      gridEl.append(
        el("div", { class: "empty-state", style: { gridColumn: "1 / -1" } }, [
          el("div", { class: "empty-state__icon" }, "🔍"),
          el("div", { class: "empty-state__title" }, "No matches"),
          el("p", {}, "Try a different search term or category."),
        ]),
      );
    } else {
      list.forEach((p) => gridEl.append(productCard(p)));
    }
  }

  const onSearch = debounce((e) => {
    currentQuery = e.target.value;
    applyFilters();
  }, 120);

  const filters = el("div", { class: "section__header" }, [
    el("div", {}, [
      el("h1", { class: "section__title" }, category ? category.name : "Full catalog"),
      el(
        "p",
        { class: "section__subtitle" },
        category ? category.description : "All games we currently support.",
      ),
    ]),
    el("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" } }, [
      el("input", {
        type: "search",
        class: "form-field__input",
        placeholder: "Search games…",
        value: initialQuery,
        "aria-label": "Search games",
        style: { width: "220px" },
        oninput: onSearch,
      }),
      el(
        "select",
        {
          class: "form-field__select",
          "aria-label": "Sort by",
          style: { width: "180px" },
          onchange: (e) => {
            currentSort = e.target.value;
            applyFilters();
          },
        },
        [
          el("option", { value: "popular", selected: currentSort === "popular" }, "Popular"),
          el("option", { value: "price-asc", selected: currentSort === "price-asc" }, "Price: low to high"),
          el("option", { value: "price-desc", selected: currentSort === "price-desc" }, "Price: high to low"),
          el("option", { value: "name", selected: currentSort === "name" }, "Name (A–Z)"),
        ],
      ),
    ]),
  ]);

  const sidebar = el("aside", { class: "summary-card", style: { position: "sticky", top: "80px" } }, [
    el("h3", { style: { fontSize: "14px", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--text-muted)", marginBottom: "12px" } }, "Categories"),
    ...[{ id: "all", name: "All games", icon: "🎮" }, ...categories].map((c) =>
      el(
        "a",
        {
          href: `#/category/${c.id}`,
          style: {
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "8px 10px",
            borderRadius: "8px",
            color: c.id === categoryId ? "var(--text)" : "var(--text-muted)",
            background: c.id === categoryId ? "var(--surface)" : "transparent",
            fontWeight: c.id === categoryId ? "600" : "400",
          },
        },
        [el("span", { "aria-hidden": "true" }, c.icon), el("span", {}, c.name)],
      ),
    ),
  ]);

  applyFilters();

  return el("div", {}, [
    breadcrumb(category),
    filters,
    el(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "220px 1fr",
          gap: "32px",
          alignItems: "start",
        },
      },
      [sidebar, gridEl],
    ),
    // Mobile fallback layout (the sidebar collapses when there's no room)
    el("style", {}, [
      `@media (max-width: 720px) { .site-main > .container > div > div:last-child { grid-template-columns: 1fr !important; } .site-main aside.summary-card { display: none; } }`,
    ]),
  ]);
}
