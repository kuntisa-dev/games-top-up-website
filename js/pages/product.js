import { debounce, el } from "../utils/dom.js";
import { icon } from "../utils/icons.js";
import { getProductById, getCategoryById, paymentMethods } from "../data/products.js";
import { money } from "../utils/format.js";
import { validateGameId, validateRequired } from "../utils/validate.js";
import { lastAccountFor, lineItem, startCheckout, totalsFor } from "../store.js";
import { toast } from "../components/toast.js";
import { navigate } from "../router.js";
import { lookupPlayer } from "../utils/player-lookup.js";
import { kh } from "../utils/kh.js";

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

/** Card header used by each block on the page (icon, title, subtitle, optional tag). */
function blockHead(iconName, title, subtitle, tag) {
  return el("header", { class: "buy-card__head" }, [
    el("span", { class: "buy-card__icon", "aria-hidden": "true" }, icon(iconName, 20)),
    el("div", {}, [el("h2", { class: "buy-card__title" }, title), el("p", { class: "buy-card__sub" }, subtitle)]),
    tag ? el("span", { class: "buy-card__tag" }, tag) : null,
  ]);
}

export function renderProduct(params) {
  const product = getProductById(params.id);
  if (!product) {
    return el("div", { class: "empty-state" }, [
      el("div", { class: "empty-state__icon" }, icon("help-circle", 32)),
      el("div", { class: "empty-state__title" }, ["Product not found", kh("រកមិនឃើញផលិតផលនេះទេ")]),
      el("a", { class: "btn btn--primary", href: "#/category/all" }, ["Browse catalog", kh("មើលហ្គេមទាំងអស់", { inline: true })]),
    ]);
  }

  const category = getCategoryById(product.categoryId);
  const khqr = paymentMethods[0];
  // Returning customers: reuse the account from their last order for this game.
  const saved = lastAccountFor(product.id) || {};
  const state = {
    // { kind: "pass" | "denom", index } — nothing picked yet; the user chooses on purpose.
    pick: null,
    fieldValues: Object.fromEntries(product.fields.map((f) => [f.key, saved[f.key] || ""])),
    agreed: true,
    // Player ID check: idle | checking | found | notfound
    player: { status: "idle", nickname: "" },
  };
  const prefilled = product.fields.some((f) => state.fieldValues[f.key]);

  const passes = product.passes || [];
  const bestValueIndex = product.denominations.reduce(
    (best, d, i, all) => ((d.bonus || 0) > (all[best].bonus || 0) ? i : best),
    0,
  );

  /* ── Account fields (validated as you leave each field) ── */

  const fieldWrappers = {};

  function checkField(f, { show = true } = {}) {
    const value = state.fieldValues[f.key];
    const err =
      f.type === "select"
        ? validateRequired(value, f.label)
        : validateGameId(value, { pattern: f.pattern, message: f.message });
    const wrapper = fieldWrappers[f.key];
    if (show) {
      wrapper.classList.toggle("is-invalid", Boolean(err));
      wrapper.classList.toggle("is-valid", !err);
      wrapper.querySelector(".form-field__error").textContent = err || "";
    }
    return err;
  }

  const fieldsGrid = el(
    "div",
    { class: "buy-fields" + (product.fields.length > 1 ? " buy-fields--2" : "") },
    product.fields.map((f) => {
      const fieldId = `field-${f.key}`;
      const onChange = (e) => {
        state.fieldValues[f.key] = e.target.value.trim();
        resetPlayer();
        autoCheck();
        if (wrapper.classList.contains("is-invalid")) checkField(f);
      };
      const inputEl =
        f.type === "select"
          ? el(
              "select",
              {
                class: "form-field__select",
                id: fieldId,
                "aria-describedby": `${fieldId}-error`,
                onchange: (e) => {
                  onChange(e);
                  checkField(f);
                },
              },
              [
                el("option", { value: "" }, `Select ${f.label.toLowerCase()} · ជ្រើសរើស${f.labelKm || ""}`),
                ...(f.options || []).map((opt) =>
                  el("option", { value: opt.value, selected: opt.value === state.fieldValues[f.key] }, opt.label),
                ),
              ],
            )
          : el("input", {
              class: "form-field__input",
              type: f.type || "text",
              id: fieldId,
              placeholder: f.placeholder || "",
              value: state.fieldValues[f.key] || null,
              autocomplete: "off",
              inputmode: /^\^[[\]0-9\\d{},-]*\$$/.test(f.pattern || "") ? "numeric" : null,
              "aria-describedby": `${fieldId}-error`,
              oninput: onChange,
              onblur: () => state.fieldValues[f.key] && checkField(f),
            });
      const wrapper = el("div", { class: "form-field" }, [
        el("label", { class: "form-field__label", for: fieldId }, [
          f.label,
          el("span", { class: "req" }, " *"),
          f.labelKm ? kh(f.labelKm, { inline: true }) : null,
        ]),
        el("div", { class: "form-field__control" }, [
          inputEl,
          el("span", { class: "form-field__ok", "aria-hidden": "true" }, icon("check", 16)),
        ]),
        f.hint ? el("span", { class: "form-field__hint" }, f.hint) : null,
        el("span", { class: "form-field__error", id: `${fieldId}-error` }),
      ]);
      fieldWrappers[f.key] = wrapper;
      return wrapper;
    }),
  );
  // Show the green tick on fields we filled in from the last order.
  product.fields.forEach((f) => state.fieldValues[f.key] && checkField(f));

  /* ── Player ID check (demo lookup, see utils/player-lookup.js) ── */

  const playerBox = el("div", { class: "player-check", "aria-live": "polite" });
  let lookupToken = 0; // ignores answers for an ID the user has since changed

  /** First field that fails validation (and point the user at it), or null. */
  function firstInvalidField() {
    const bad = product.fields.find((f) => checkField(f));
    if (bad) {
      const input = fieldWrappers[bad.key].querySelector("input, select");
      input.scrollIntoView({ behavior: "smooth", block: "center" });
      input.focus({ preventScroll: true });
      toast(`Please check your ${bad.label} · សូមពិនិត្យ${bad.labelKm || ""}ម្តងទៀត`, { variant: "error" });
    }
    return bad || null;
  }

  function resetPlayer() {
    if (state.player.status === "idle") return;
    lookupToken++;
    state.player = { status: "idle", nickname: "" };
    renderPlayer();
    renderSummary();
  }

  /**
   * Look the player up. `silent` is for the automatic check while typing:
   * it quietly waits until every field looks valid instead of showing errors.
   */
  async function verifyPlayer({ silent = false } = {}) {
    if (state.player.status === "found") return true; // any edit resets this
    if (state.player.status === "checking") return false;
    if (silent) {
      if (product.fields.some((f) => checkField(f, { show: false }))) return false;
    } else if (firstInvalidField()) {
      return false;
    }
    const token = ++lookupToken;
    state.player = { status: "checking", nickname: "" };
    renderPlayer();
    const result = await lookupPlayer(product, state.fieldValues);
    if (token !== lookupToken) return false;
    state.player = result.found ? { status: "found", nickname: result.nickname } : { status: "notfound", nickname: "" };
    renderPlayer();
    renderSummary();
    return result.found;
  }

  // Check automatically once the customer stops typing.
  const autoCheck = debounce(() => verifyPlayer({ silent: true }), 800);

  function renderPlayer() {
    const { status, nickname } = state.player;
    const checkBtn = (label) =>
      el("button", { class: "btn btn--outline player-check__btn", type: "button", onclick: () => verifyPlayer() }, [
        icon("search", 16),
        label,
        kh("ពិនិត្យ ID", { inline: true }),
      ]);

    if (status === "checking") {
      playerBox.className = "player-check player-check--checking";
      playerBox.replaceChildren(
        el("span", { class: "spinner spinner--sm", "aria-hidden": "true" }),
        el("span", {}, ["Checking player…", kh("កំពុងពិនិត្យអ្នកលេង…", { inline: true })]),
      );
    } else if (status === "found") {
      playerBox.className = "player-check player-check--found";
      playerBox.replaceChildren(
        el("span", { class: "player-check__icon" }, icon("check", 16)),
        el("div", { class: "player-check__text" }, [
          el("small", {}, ["Player found", kh("រកឃើញអ្នកលេង", { inline: true })]),
          el("strong", {}, nickname),
        ]),
        el("span", { class: "player-check__demo", title: "Demo lookup: the nickname is made up" }, "Demo"),
      );
    } else if (status === "notfound") {
      playerBox.className = "player-check player-check--notfound";
      playerBox.replaceChildren(
        el("div", { class: "player-check__text" }, [
          el("strong", {}, ["Player not found", kh("រកមិនឃើញអ្នកលេង", { inline: true })]),
          el("small", {}, "Check your ID and try again."),
        ]),
        checkBtn("Check again"),
      );
    } else {
      playerBox.className = "player-check player-check--idle";
      playerBox.replaceChildren(
        icon("search", 16),
        el("span", {}, [
          "We'll check your ID automatically",
          kh("យើងនឹងពិនិត្យ ID របស់អ្នកដោយស្វ័យប្រវត្តិ"),
        ]),
      );
    }
  }

  /* ── Packages + passes ────────────────────────────── */

  const passGrid = el("div", { class: "denom-grid denom-grid--pass", role: "group", "aria-label": "Select pass or bundle" });
  const denomGrid = el("div", { class: "denom-grid", role: "group", "aria-label": "Select package" });

  const isPicked = (kind, index) => state.pick?.kind === kind && state.pick.index === index;

  /** A selectable card; passes and currency packages share the same selection. */
  function optionCard(kind, index, children) {
    const selected = isPicked(kind, index);
    return el(
      "button",
      {
        class: "denom-card" + (kind === "pass" ? " denom-card--pass" : "") + (selected ? " is-selected" : ""),
        type: "button",
        "aria-pressed": selected ? "true" : "false",
        onclick: () => {
          state.pick = { kind, index };
          renderOptions();
          renderSummary();
        },
      },
      children,
    );
  }

  function renderOptions() {
    passGrid.replaceChildren(
      ...passes.map((pass, idx) =>
        optionCard("pass", idx, [
          pass.tag ? el("span", { class: "denom-card__flag" }, pass.tag) : null,
          el("div", { class: "denom-card__media" + (!pass.image && product.currencyImage ? " denom-card__media--icon" : "") }, [
            el("img", { src: pass.image || product.currencyImage || product.thumbnail, alt: "", loading: "lazy" }),
          ]),
          el("div", { class: "denom-card__name" }, pass.name),
          el("p", { class: "denom-card__desc" }, pass.desc),
          el("div", { class: "denom-card__foot" }, [el("span", { class: "denom-card__price" }, money(pass.price))]),
        ]),
      ),
    );
    denomGrid.replaceChildren(
      ...product.denominations.map((d, idx) =>
        optionCard("denom", idx, [
          idx === bestValueIndex ? el("span", { class: "denom-card__flag" }, ["Best value", kh("សន្សំបំផុត", { inline: true })]) : null,
          el("div", { class: "denom-card__amount" }, [
            el(
              "span",
              { class: "denom-card__gem", "aria-hidden": "true" },
              product.currencyImage ? el("img", { src: product.currencyImage, alt: "" }) : icon(product.icon, 16),
            ),
            el("span", {}, d.amount.toLocaleString()),
          ]),
          el("div", { class: "denom-card__unit" }, product.unit),
          el("div", { class: "denom-card__foot" }, [
            el("span", { class: "denom-card__price" }, money(d.price)),
            d.bonus ? el("span", { class: "denom-card__bonus" }, `+${d.bonus}%`) : null,
          ]),
        ]),
      ),
    );
  }

  /* ── Pay / summary ────────────────────────────────── */

  /** What the user picked, as { label, amount, price }, or null. */
  function selection() {
    if (!state.pick) return null;
    if (state.pick.kind === "pass") {
      const pass = passes[state.pick.index];
      return { label: pass.name, amount: 0, price: pass.price };
    }
    const d = product.denominations[state.pick.index];
    return { label: `${d.amount.toLocaleString()} ${product.unit}`, amount: d.amount, price: d.price };
  }

  function selectedItem() {
    const sel = selection();
    return lineItem({
      productId: product.id,
      productName: product.short,
      productIcon: product.icon,
      denominationAmount: sel.amount,
      denominationLabel: sel.label,
      unitPrice: sel.price,
      playerName: state.player.nickname,
      quantity: 1,
      fields: { ...state.fieldValues },
    });
  }

  /** Validate everything; on failure, point the user at the first problem. */
  function ready() {
    if (firstInvalidField()) return false;
    if (!state.agreed) {
      toast("Please agree to the terms to continue · សូមយល់ព្រមលក្ខខណ្ឌដើម្បីបន្ត", { variant: "error" });
      return false;
    }
    return true;
  }

  async function payNow() {
    if (!state.pick || !ready()) return;
    // Like real stores: confirm whose account this is before taking payment.
    if (state.player.status !== "found") {
      const found = await verifyPlayer();
      if (found) {
        toast(`Player found: ${state.player.nickname}. Tap Pay to continue · ចុចបង់ប្រាក់ដើម្បីបន្ត`, { variant: "success" });
      } else if (state.player.status === "notfound") {
        playerBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    startCheckout({ items: [selectedItem()] });
    navigate("/pay");
  }

  const summaryEl = el("div", { class: "buy-summary" });
  const payButtons = [];
  const makePayButton = () => {
    const btn = el("button", { class: "btn btn--primary btn--lg btn--full buy-pay", type: "button", onclick: payNow });
    payButtons.push(btn);
    return btn;
  };
  const barInfo = el("div", { class: "buy-bar__info" });

  function renderSummary() {
    const sel = selection();
    const picked = Boolean(sel);
    const { fee, total } = totalsFor(picked ? [{ unitPrice: sel.price, quantity: 1 }] : []);

    summaryEl.replaceChildren(
      state.player.status === "found"
        ? el("div", { class: "summary-row" }, [
            el("span", {}, ["Player", kh("អ្នកលេង", { inline: true })]),
            el("strong", {}, state.player.nickname),
          ])
        : null,
      el("div", { class: "summary-row" }, [
        el("span", {}, ["Package", kh("កញ្ចប់", { inline: true })]),
        el("span", {}, picked ? sel.label : "—"),
      ]),
      el("div", { class: "summary-row" }, [
        el("span", {}, ["Service fee", kh("ថ្លៃសេវា", { inline: true })]),
        el("span", {}, picked ? money(fee) : "—"),
      ]),
      el("div", { class: "summary-row summary-row--total" }, [
        el("span", {}, ["Total", kh("សរុប", { inline: true })]),
        el("span", {}, picked ? money(total) : "—"),
      ]),
    );

    payButtons.forEach((btn) => {
      btn.disabled = !picked;
      btn.replaceChildren(
        ...(picked
          ? [icon("zap", 18), `Pay ${money(total)}`, kh("បង់ប្រាក់", { inline: true })]
          : [icon("shopping-cart", 18), "Select a package", kh("ជ្រើសរើសកញ្ចប់", { inline: true })]),
      );
    });
    barInfo.replaceChildren(
      el(
        "span",
        { class: "buy-bar__label" },
        picked ? sel.label : ["No package selected", kh("មិនទាន់ជ្រើសរើសកញ្ចប់")],
      ),
      el("strong", {}, picked ? money(total) : "—"),
    );
  }

  const paymentCard = el("section", { class: "buy-card buy-card--pay" }, [
    blockHead("wallet", ["Payment method", kh("វិធីបង់ប្រាក់", { inline: true })], "Pay by scanning a QR code · បង់ប្រាក់ដោយស្កេន QR"),
    el("div", { class: "pay-option is-selected" }, [
      el("span", { class: "pay-option__logo", "aria-hidden": "true" }, "KHQR"),
      el("div", {}, [
        el("strong", {}, khqr.name),
        el("div", { class: "pay-option__hint" }, [khqr.hint, kh(khqr.hintKm)]),
      ]),
      el("span", { class: "pay-option__check", "aria-hidden": "true" }, icon("check", 14)),
    ]),
    el("label", { class: "buy-terms" }, [
      el("input", {
        type: "checkbox",
        checked: true,
        onchange: (e) => {
          state.agreed = e.target.checked;
        },
      }),
      el("span", {}, [
        "I have read and agree to the ",
        el("a", { href: "#/about" }, "terms and conditions"),
        kh("ខ្ញុំបានអាន និងយល់ព្រមតាមលក្ខខណ្ឌ"),
      ]),
    ]),
    summaryEl,
    makePayButton(),
    el("p", { class: "buy-trust" }, [icon("shield", 14), "Secure checkout · Auto delivery · 24/7 support"]),
  ]);

  // Mobile: a bar pinned to the bottom so Pay is always one tap away.
  const mobileBar = el("div", { class: "buy-bar" }, [barInfo, makePayButton()]);

  renderOptions();
  renderPlayer();
  renderSummary();
  // Returning customer with a saved account: check it straight away.
  if (prefilled && product.fields.every((f) => state.fieldValues[f.key])) verifyPlayer();

  const badges = [
    el("span", { class: "pill pill--gold" }, [icon("zap", 13), "Auto delivery", kh("បញ្ចូលស្វ័យប្រវត្តិ", { inline: true })]),
    el("span", { class: "pill pill--green" }, [icon("shield", 13), "Secure", kh("សុវត្ថិភាព", { inline: true })]),
    (product.badges || []).includes("hot") ? el("span", { class: "pill pill--hot" }, [icon("flame", 13), "Popular", kh("ពេញនិយម", { inline: true })]) : null,
    (product.badges || []).includes("new") ? el("span", { class: "pill pill--new" }, ["New", kh("ថ្មី", { inline: true })]) : null,
  ];

  return el("div", { class: "buy-page" }, [
    breadcrumb(product, category),
    el("section", { class: "buy-hero" }, [
      el("div", { class: `buy-hero__thumb product-card__art--${product.art}` },
        product.thumbnail ? el("img", { src: product.thumbnail, alt: "" }) : icon(product.icon, 40),
      ),
      el("div", {}, [
        el("h1", { class: "buy-hero__title" }, product.name),
        el("p", { class: "buy-hero__meta" }, `by ${product.publisher}${category ? ` · ${category.name}` : ""}`),
        el("div", { class: "buy-hero__pills" }, badges),
      ]),
    ]),
    el("div", { class: "buy-layout" }, [
      el("div", { class: "buy-main" }, [
        el("section", { class: "buy-card" }, [
          blockHead(
            "user",
            ["Account information", kh("ព័ត៌មានគណនី", { inline: true })],
            "Tell us where to deliver your items · បញ្ចូលគណនីដែលត្រូវទទួល",
          ),
          prefilled
            ? el("p", { class: "buy-prefill" }, [
                icon("check", 14),
                "Filled in from your last order",
                kh("បានបំពេញពីការបញ្ជាទិញចុងក្រោយរបស់អ្នក", { inline: true }),
              ])
            : null,
          fieldsGrid,
          playerBox,
        ]),
        passes.length
          ? el("section", { class: "buy-card" }, [
              blockHead(
                "star",
                "Passes & bundles",
                "Weekly, monthly and season passes",
                `${passes.length} ${passes.length === 1 ? "pass" : "passes"}`,
              ),
              passGrid,
            ])
          : null,
        el("section", { class: "buy-card" }, [
          blockHead(
            product.icon,
            ["Select package", kh("ជ្រើសរើសកញ្ចប់", { inline: true })],
            "Bigger packs include bonus credits · កញ្ចប់ធំៗមានបូនុសបន្ថែម",
            `${product.denominations.length} packages · ${product.denominations.length} កញ្ចប់`,
          ),
          denomGrid,
        ]),
      ]),
      el("aside", { class: "buy-side" }, [paymentCard]),
    ]),
    mobileBar,
  ]);
}
