import { el } from "../utils/dom.js";
import { icon } from "../utils/icons.js";
import { categories, getCategoryById, productsInCategory } from "../data/products.js";
import { debounce } from "../utils/dom.js";
import { productCard } from "../components/product-card.js";
import { kh } from "../utils/kh.js";

function breadcrumb(category) {
  return el("nav", { class: "breadcrumb", "aria-label": "Breadcrumb" }, [
    el("a", { href: "#/" }, "Home"),
    el("span", { class: "breadcrumb__sep" }, "›"),
    el("a", { href: "#/category/all" }, "Catalog"),
    category ? el("span", { class: "breadcrumb__sep" }, "›") : null,
    category ? el("span", {}, category.name) : null,
  ]);
}

export function renderCategory(params, query) {
  const categoryId = params.id || "all";
  const category = categoryId === "all" ? null : getCategoryById(categoryId);
  const initialQuery = (query && query.q) || "";

  const allProducts = productsInCategory(categoryId);
  let currentQuery = initialQuery;

  const gridEl = el("div", { class: "product-grid catalog-product-grid" });
  const countEl = el("p", { class: "catalog-count", "aria-live": "polite" });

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
    // Popular first: games with the "hot" badge lead the list.
    list.sort((a, b) => {
      const aHot = (a.badges || []).includes("hot") ? 0 : 1;
      const bHot = (b.badges || []).includes("hot") ? 0 : 1;
      return aHot - bHot;
    });
    gridEl.replaceChildren();
    countEl.replaceChildren(`${list.length} ${list.length === 1 ? "game" : "games"}`, kh(`${list.length} ហ្គេម`, { inline: true }));
    if (list.length === 0) {
      gridEl.append(
        el("div", { class: "empty-state", style: { gridColumn: "1 / -1" } }, [
          el("div", { class: "empty-state__icon" }, icon("search", 32)),
          el("div", { class: "empty-state__title" }, ["No matches", kh("រកមិនឃើញទេ")]),
          el("p", {}, ["Try a different search term or category.", kh("សូមសាកល្បងពាក្យស្វែងរក ឬប្រភេទហ្គេមផ្សេង។")]),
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

  const chips = el(
    "nav",
    { class: "catalog-chips", "aria-label": "Categories" },
    [{ id: "all", name: "All games", icon: "gamepad" }, ...categories].map((c) =>
      el(
        "a",
        {
          href: `#/category/${c.id}`,
          class: "catalog-chip" + (c.id === categoryId ? " is-active" : ""),
          "aria-current": c.id === categoryId ? "page" : null,
        },
        [icon(c.icon, 16), c.name],
      ),
    ),
  );

  const filters = el("div", { class: "section__header catalog-toolbar" }, [
    el("div", {}, [
      el("h1", { class: "section__title" }, category ? [category.name, kh(category.nameKm)] : ["Full catalog", kh("ហ្គេមទាំងអស់")]),
      el(
        "p",
        { class: "section__subtitle" },
        category
          ? [category.description, kh(category.descriptionKm)]
          : ["All games we currently support.", kh("ហ្គេមទាំងអស់ដែលយើងមានលក់បច្ចុប្បន្ន។")],
      ),
    ]),
    el("div", { class: "catalog-controls" }, [
      el("label", { class: "catalog-search" }, [
        icon("search", 18),
        el("input", {
          type: "search",
          class: "form-field__input",
          placeholder: "Search games… · ស្វែងរកហ្គេម…",
          value: initialQuery,
          "aria-label": "Search games",
          oninput: onSearch,
        }),
      ]),
    ]),
    chips,
  ]);

  applyFilters();

  return el("div", {}, [
    breadcrumb(category),
    filters,
    el("div", { class: "catalog-results" }, [countEl, gridEl]),
  ]);
}
