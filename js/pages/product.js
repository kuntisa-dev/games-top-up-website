import { el } from "../utils/dom.js";
import { getProductById, getCategoryById } from "../data/products.js";
import { money } from "../utils/format.js";
import { validateGameId, validateRequired } from "../utils/validate.js";
import { addToCart } from "../store.js";
import { open as openCart } from "../components/cart-drawer.js";
import { toast } from "../components/toast.js";

function breadcrumb(product, category) {
  return el("nav", { class: "breadcrumb", "aria-label": "Breadcrumb" }, [
    el("a", { href: "#/" }, "Home"),
    el("span", { class: "breadcrumb__sep" }, "›"),
    el("a", { href: "#/category/all" }, "Catalog"),
    category ? el("span", { class: "breadcrumb__sep" }, "›") : null,
    category ? el("a", { href: `#/category/${category.id}` }, category.name) : null,
    el("span", { class: "breadcrumb__sep" }, "›"),
    el("span", {}, product.short),
  ]);
}

export function renderProduct(params) {
  const product = getProductById(params.id);
  if (!product) {
    return el("div", { class: "empty-state" }, [
      el("div", { class: "empty-state__icon" }, "❓"),
      el("div", { class: "empty-state__title" }, "Product not found"),
      el("a", { class: "btn btn--primary", href: "#/category/all" }, "Browse catalog"),
    ]);
  }

  const category = getCategoryById(product.categoryId);
  const state = {
    denominationIndex: 0,
    fieldValues: Object.fromEntries(product.fields.map((f) => [f.key, ""])),
    quantity: 1,
  };

  const denomGrid = el("div", { class: "denom-grid" });
  const formContainer = el("div");
  const summaryContainer = el("div", { class: "summary-card" });

  function renderDenoms() {
    denomGrid.replaceChildren();
    product.denominations.forEach((d, idx) => {
      const node = el(
        "button",
        {
          class: "denom-card" + (idx === state.denominationIndex ? " is-selected" : ""),
          type: "button",
          onclick: () => {
            state.denominationIndex = idx;
            renderDenoms();
            renderSummary();
          },
        },
        [
          d.bonus ? el("span", { class: "denom-card__bonus" }, `+${d.bonus}% bonus`) : null,
          el("div", { class: "denom-card__amount" }, `${d.amount.toLocaleString()} ${product.icon}`),
          el("div", { class: "denom-card__price" }, money(d.price)),
        ],
      );
      denomGrid.append(node);
    });
  }

  function renderFields() {
    const fields = product.fields.map((f) => {
      const fieldId = `field-${f.key}`;
      const errorEl = el("span", { class: "form-field__error" }, "");
      let inputEl;
      if (f.type === "select") {
        inputEl = el(
          "select",
          {
            class: "form-field__select",
            id: fieldId,
            "aria-describedby": `${fieldId}-error`,
            onchange: (e) => {
              state.fieldValues[f.key] = e.target.value;
              wrapper.classList.remove("is-invalid");
            },
          },
          [
            el("option", { value: "" }, `Select ${f.label.toLowerCase()}`),
            ...(f.options || []).map((opt) => el("option", { value: opt.value }, opt.label)),
          ],
        );
      } else {
        inputEl = el("input", {
          class: "form-field__input",
          type: f.type || "text",
          id: fieldId,
          placeholder: f.placeholder || "",
          "aria-describedby": `${fieldId}-error`,
          oninput: (e) => {
            state.fieldValues[f.key] = e.target.value;
            wrapper.classList.remove("is-invalid");
          },
        });
      }
      const wrapper = el("div", { class: "form-field" }, [
        el("label", { class: "form-field__label", for: fieldId }, f.label),
        inputEl,
        f.hint ? el("span", { class: "form-field__hint" }, f.hint) : null,
        errorEl,
      ]);
      // tag wrapper so we can mark invalid later
      wrapper.dataset.fieldKey = f.key;
      errorEl.id = `${fieldId}-error`;
      return wrapper;
    });

    formContainer.replaceChildren(...fields);
  }

  function validate() {
    let firstError = null;
    for (const f of product.fields) {
      const value = state.fieldValues[f.key];
      let err = null;
      if (f.type === "select") {
        err = validateRequired(value, f.label);
      } else {
        err = validateGameId(value, { pattern: f.pattern, message: f.message });
      }
      const wrapper = formContainer.querySelector(`[data-field-key="${f.key}"]`);
      if (!wrapper) continue;
      if (err) {
        wrapper.classList.add("is-invalid");
        const errEl = wrapper.querySelector(".form-field__error");
        if (errEl) errEl.textContent = err;
        if (!firstError) firstError = wrapper;
      } else {
        wrapper.classList.remove("is-invalid");
      }
    }
    if (firstError) {
      firstError.querySelector("input, select")?.focus();
      return false;
    }
    return true;
  }

  function renderSummary() {
    const d = product.denominations[state.denominationIndex];
    const total = d.price * state.quantity;
    summaryContainer.replaceChildren(
      el("h3", { style: { fontSize: "16px", fontWeight: "700" } }, "Order summary"),
      el("div", { class: "summary-row" }, [
        el("span", {}, "Item"),
        el("span", {}, `${d.amount.toLocaleString()} ${product.short}`),
      ]),
      el("div", { class: "summary-row" }, [el("span", {}, "Unit price"), el("span", {}, money(d.price))]),
      el(
        "div",
        { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" } },
        [
          el("span", { class: "muted", style: { fontSize: "14px" } }, "Quantity"),
          el("div", { style: { display: "flex", gap: "8px", alignItems: "center" } }, [
            el(
              "button",
              {
                class: "icon-btn",
                style: { width: "32px", height: "32px" },
                "aria-label": "Decrease",
                onclick: () => {
                  state.quantity = Math.max(1, state.quantity - 1);
                  renderSummary();
                },
              },
              "−",
            ),
            el("span", { class: "mono", style: { minWidth: "24px", textAlign: "center" } }, String(state.quantity)),
            el(
              "button",
              {
                class: "icon-btn",
                style: { width: "32px", height: "32px" },
                "aria-label": "Increase",
                onclick: () => {
                  state.quantity = Math.min(99, state.quantity + 1);
                  renderSummary();
                },
              },
              "+",
            ),
          ]),
        ],
      ),
      el("div", { class: "summary-row summary-row--total" }, [
        el("span", {}, "Total"),
        el("span", {}, money(total)),
      ]),
      el(
        "button",
        {
          class: "btn btn--primary btn--lg btn--full",
          onclick: () => {
            if (!validate()) {
              toast("Please fix the errors above", { variant: "error" });
              return;
            }
            const d2 = product.denominations[state.denominationIndex];
            addToCart({
              productId: product.id,
              productName: product.short,
              productIcon: product.icon,
              denominationAmount: d2.amount,
              denominationLabel: `${d2.amount.toLocaleString()} ${product.icon}`,
              unitPrice: d2.price,
              quantity: state.quantity,
              fields: { ...state.fieldValues },
            });
            toast(`Added ${state.quantity} × ${d2.amount.toLocaleString()} ${product.short}`, {
              variant: "success",
            });
            openCart();
          },
        },
        "Add to cart",
      ),
      el("p", { class: "muted", style: { fontSize: "12px", textAlign: "center" } },
        "Demo project — no real payment is taken.",
      ),
    );
  }

  renderDenoms();
  renderFields();
  renderSummary();

  return el("div", {}, [
    breadcrumb(product, category),
    el("div", { class: "product-page" }, [
      el("div", { class: `product-page__art product-card__art--${product.art}` }, product.icon),
      el("div", {}, [
        el("h1", { class: "product-page__title" }, product.name),
        el("p", { class: "product-page__meta" }, `by ${product.publisher} · ${category ? category.name : ""}`),

        el("h3", { class: "product-page__section-title" }, "Choose amount"),
        denomGrid,

        el("h3", { class: "product-page__section-title" }, "Account info"),
        formContainer,

        el("div", { style: { marginTop: "24px" } }, summaryContainer),
      ]),
    ]),
  ]);
}
