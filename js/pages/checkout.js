import { el } from "../utils/dom.js";
import { money } from "../utils/format.js";
import { paymentMethods } from "../data/products.js";
import { validateEmail, validatePhone } from "../utils/validate.js";
import { cartTotals, getState, placeOrder, setLastCheckout } from "../store.js";
import { navigate } from "../router.js";
import { toast } from "../components/toast.js";
import { txnId } from "../utils/id.js";

function breadcrumb() {
  return el("nav", { class: "breadcrumb", "aria-label": "Breadcrumb" }, [
    el("a", { href: "#/" }, "Home"),
    el("span", { class: "breadcrumb__sep" }, "›"),
    el("span", {}, "Checkout"),
  ]);
}

function emptyCheckout() {
  return el("div", { class: "empty-state" }, [
    el("div", { class: "empty-state__icon" }, "🛒"),
    el("div", { class: "empty-state__title" }, "Your cart is empty"),
    el("p", {}, "Add a product to your cart to start checking out."),
    el("a", { class: "btn btn--primary", href: "#/category/all" }, "Browse catalog"),
  ]);
}

export function renderCheckout() {
  const state = getState();
  if (!state.cart.length) {
    return el("div", {}, [breadcrumb(), emptyCheckout()]);
  }

  const ui = {
    paymentMethodId: paymentMethods[0].id,
    contact: { phone: "", email: "" },
  };

  const paymentGrid = el("div", { class: "payment-grid" });
  function renderPayments() {
    paymentGrid.replaceChildren(
      ...paymentMethods.map((pm) =>
        el(
          "button",
          {
            class: "payment-card" + (pm.id === ui.paymentMethodId ? " is-selected" : ""),
            type: "button",
            onclick: () => {
              ui.paymentMethodId = pm.id;
              renderPayments();
            },
          },
          [
            el("div", { class: "payment-card__icon" }, pm.icon),
            el("div", { class: "payment-card__name" }, pm.name),
            el("div", { class: "payment-card__hint" }, pm.hint),
          ],
        ),
      ),
    );
  }
  renderPayments();

  const phoneInput = el("input", {
    class: "form-field__input",
    id: "co-phone",
    type: "tel",
    placeholder: "+855 12 345 678",
    inputmode: "tel",
    oninput: (e) => {
      ui.contact.phone = e.target.value;
      phoneWrap.classList.remove("is-invalid");
    },
  });
  const phoneErr = el("span", { class: "form-field__error", id: "co-phone-err" });
  const phoneWrap = el("div", { class: "form-field" }, [
    el("label", { class: "form-field__label", for: "co-phone" }, "Phone (for receipt)"),
    phoneInput,
    el("span", { class: "form-field__hint" }, "We'll send a copy of the receipt to this number."),
    phoneErr,
  ]);

  const emailInput = el("input", {
    class: "form-field__input",
    id: "co-email",
    type: "email",
    placeholder: "you@example.com (optional)",
    oninput: (e) => {
      ui.contact.email = e.target.value;
      emailWrap.classList.remove("is-invalid");
    },
  });
  const emailErr = el("span", { class: "form-field__error", id: "co-email-err" });
  const emailWrap = el("div", { class: "form-field" }, [
    el("label", { class: "form-field__label", for: "co-email" }, "Email (optional)"),
    emailInput,
    emailErr,
  ]);

  const { subtotal, fee, total } = cartTotals();

  const summary = el("aside", { class: "summary-card", style: { position: "sticky", top: "80px" } }, [
    el("h3", { style: { fontSize: "16px", fontWeight: "700" } }, "Order summary"),
    ...state.cart.map((line) =>
      el(
        "div",
        { style: { display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "14px" } },
        [
          el("span", {}, [
            el("strong", {}, `${line.quantity}× `),
            line.productName,
            el("span", { class: "muted" }, ` · ${line.denominationLabel}`),
          ]),
          el("span", {}, money(line.unitPrice * line.quantity)),
        ],
      ),
    ),
    el("hr", { style: { border: "none", borderTop: "1px solid var(--border)", margin: "8px 0" } }),
    el("div", { class: "summary-row" }, [el("span", {}, "Subtotal"), el("span", {}, money(subtotal))]),
    el("div", { class: "summary-row" }, [el("span", {}, "Service fee (2%)"), el("span", {}, money(fee))]),
    el("div", { class: "summary-row summary-row--total" }, [el("span", {}, "Total"), el("span", {}, money(total))]),
    el(
      "button",
      {
        class: "btn btn--primary btn--lg btn--full",
        onclick: handlePay,
      },
      `Pay ${money(total)}`,
    ),
    el(
      "a",
      {
        class: "btn btn--outline btn--full",
        href: "#/category/all",
      },
      "Continue shopping",
    ),
  ]);

  function handlePay() {
    const phoneError = validatePhone(ui.contact.phone);
    const emailError = validateEmail(ui.contact.email);
    let ok = true;
    if (phoneError) {
      phoneWrap.classList.add("is-invalid");
      phoneErr.textContent = phoneError;
      ok = false;
    }
    if (emailError) {
      emailWrap.classList.add("is-invalid");
      emailErr.textContent = emailError;
      ok = false;
    }
    if (!ok) {
      toast("Please fix the errors above", { variant: "error" });
      return;
    }

    const newId = txnId();
    setLastCheckout({
      txnId: newId,
      paymentMethodId: ui.paymentMethodId,
      contact: { ...ui.contact },
    });
    navigate("/processing");
  }

  return el("div", {}, [
    breadcrumb(),
    el("h1", { class: "section__title", style: { marginBottom: "8px" } }, "Checkout"),
    el(
      "p",
      { class: "muted", style: { marginBottom: "24px" } },
      "Demo only — no real payment is processed. The order will appear in your history.",
    ),
    el("div", { class: "checkout-layout" }, [
      el("div", {}, [
        el("h3", { class: "product-page__section-title", style: { marginTop: 0 } }, "Contact"),
        phoneWrap,
        emailWrap,

        el("h3", { class: "product-page__section-title" }, "Payment method"),
        paymentGrid,
      ]),
      summary,
    ]),
  ]);
}

export function renderProcessing() {
  const state = getState();
  const last = state.lastCheckout;
  if (!last || !state.cart.length) {
    return el("div", {}, [
      el("div", { class: "empty-state" }, [
        el("div", { class: "empty-state__icon" }, "⏱️"),
        el("div", { class: "empty-state__title" }, "Nothing to process"),
        el("a", { class: "btn btn--primary", href: "#/category/all" }, "Browse catalog"),
      ]),
    ]);
  }

  setTimeout(() => {
    const order = placeOrder({
      paymentMethodId: last.paymentMethodId,
      contact: last.contact,
    });
    navigate(`/receipt/${order.id}`);
  }, 1800);

  return el("div", { class: "processing" }, [
    el("div", { class: "spinner", "aria-hidden": "true" }),
    el("h2", {}, "Processing your payment…"),
    el("p", { class: "muted" }, "Please don't close this window. This usually takes a few seconds."),
  ]);
}
