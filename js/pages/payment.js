/**
 * Simulated QR payment gateway, modelled on how Cambodian checkouts work
 * (merchant shows a KHQR, customer scans it in a banking app, the page
 * notices the payment and redirects). Nothing here talks to a real bank:
 * the QR encodes a plain demo string that no banking app can pay.
 */

import { el, trapFocus } from "../utils/dom.js";
import { icon } from "../utils/icons.js";
import { money, riel } from "../utils/format.js";
import { getState, placeOrder, totalsFor } from "../store.js";
import { navigate } from "../router.js";
import { kh } from "../utils/kh.js";

const QR_LIFETIME_S = 180;
const MERCHANT = "Tisa TopUp Demo Store";

/** Render text as an SVG QR code using the vendored qrcode-generator (global `qrcode`). */
function qrSvg(text) {
  const qr = window.qrcode(0, "M");
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  let path = "";
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.isDark(r, c)) path += `M${c} ${r}h1v1h-1z`;
    }
  }
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `-2 -2 ${n + 4} ${n + 4}`);
  svg.setAttribute("shape-rendering", "crispEdges");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Payment QR code (demo)");
  svg.innerHTML = `<rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${path}" fill="#111"/>`;
  return svg;
}

function demoPayload(txn, total) {
  return `TOPUPDEMO|txn=${txn}|amount=${total.toFixed(2)}|currency=USD|note=DEMO ONLY - NOT A REAL KHQR`;
}

function formatClock(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export function renderPayment() {
  const state = getState();
  const last = state.lastCheckout;
  if (!last || !last.items?.length) {
    return el("div", { class: "empty-state" }, [
      el("div", { class: "empty-state__icon" }, icon("clock", 32)),
      el("div", { class: "empty-state__title" }, ["No payment in progress", kh("មិនមានការបង់ប្រាក់កំពុងដំណើរការទេ")]),
      el("a", { class: "btn btn--primary", href: "#/category/all" }, ["Browse catalog", kh("មើលហ្គេមទាំងអស់", { inline: true })]),
    ]);
  }

  const items = last.items;
  const { subtotal, fee, total } = totalsFor(items);
  // "Cancel" goes back to the game page the payment started from.
  const backHref = `#/product/${items[0].productId}`;

  let secondsLeft = QR_LIFETIME_S;
  let status = "waiting"; // waiting | expired | paid
  let countdownTimer = null;

  /* ── KHQR card ───────────────────────────────────── */

  const qrBox = el("div", { class: "khqr__qr" });
  const clockEl = el("span", { class: "mono" }, formatClock(secondsLeft));
  const statusEl = el("div", { class: "gateway-status", role: "status" });
  const simulateBtn = el(
    "button",
    { class: "btn btn--primary btn--lg btn--full", type: "button", onclick: () => openPhone() },
    [icon("smartphone", 18), "Simulate scan with phone", kh("សាកល្បងស្កេនដោយទូរស័ព្ទ", { inline: true })],
  );

  function drawQr() {
    qrBox.replaceChildren(
      qrSvg(demoPayload(last.txnId, total)),
      el("span", { class: "khqr__qr-logo", "aria-hidden": "true" }, "$"),
    );
    if (status === "expired") {
      qrBox.append(
        el("div", { class: "khqr__qr-overlay" }, [
          el("strong", {}, ["QR expired", kh("QR ផុតកំណត់ហើយ")]),
          el("button", { class: "btn btn--primary", type: "button", onclick: refreshQr }, ["Generate new QR", kh("បង្កើត QR ថ្មី", { inline: true })]),
        ]),
      );
    }
  }

  function renderStatus() {
    statusEl.className = `gateway-status gateway-status--${status}`;
    if (status === "waiting") {
      statusEl.replaceChildren(
        el("span", { class: "gateway-status__pulse", "aria-hidden": "true" }),
        el("span", {}, ["Waiting for payment…", kh("កំពុងរង់ចាំការបង់ប្រាក់…")]),
        el("span", { class: "gateway-status__clock" }, ["Expires in ", clockEl, kh("ផុតកំណត់ក្នុង")]),
      );
    } else if (status === "expired") {
      statusEl.replaceChildren(icon("clock", 16), el("span", {}, ["This QR code has expired.", kh("QR នេះផុតកំណត់ហើយ។")]));
    } else {
      statusEl.replaceChildren(
        icon("check-circle", 16),
        el("span", {}, ["Payment received! Redirecting…", kh("បានទទួលការបង់ប្រាក់! កំពុងបញ្ជូនបន្ត…")]),
      );
    }
    simulateBtn.disabled = status !== "waiting";
    simulateBtn.hidden = status === "paid";
  }

  function startCountdown() {
    clearInterval(countdownTimer);
    countdownTimer = setInterval(() => {
      secondsLeft -= 1;
      clockEl.textContent = formatClock(Math.max(0, secondsLeft));
      if (secondsLeft <= 0) {
        clearInterval(countdownTimer);
        status = "expired";
        closePhone();
        drawQr();
        renderStatus();
      }
    }, 1000);
  }

  function refreshQr() {
    secondsLeft = QR_LIFETIME_S;
    status = "waiting";
    clockEl.textContent = formatClock(secondsLeft);
    drawQr();
    renderStatus();
    startCountdown();
  }

  function markPaid() {
    clearInterval(countdownTimer);
    status = "paid";
    renderStatus();
    qrBox.classList.add("is-paid");
    setTimeout(() => {
      if (!node.isConnected) return;
      const order = placeOrder();
      navigate(`/receipt/${order.id}?celebrate=1`);
    }, 1600);
  }

  const khqrCard = el("section", { class: "khqr", "aria-label": "Scan to pay" }, [
    el("header", { class: "khqr__head" }, [
      el("span", { class: "khqr__brand" }, "KHQR"),
      el("span", { class: "khqr__demo" }, "DEMO"),
    ]),
    el("div", { class: "khqr__body" }, [
      el("div", { class: "khqr__merchant" }, MERCHANT),
      el("div", { class: "khqr__amount" }, [
        el("span", {}, money(total)),
        el("small", {}, `≈ ${riel(total)}`),
      ]),
      el("div", { class: "khqr__cut", "aria-hidden": "true" }),
      qrBox,
      el("p", { class: "khqr__hint" }, ["Scan with any KHQR banking app", kh("ស្កេនដោយកម្មវិធីធនាគារដែលគាំទ្រ KHQR")]),
    ]),
  ]);

  /* ── Phone simulator (stands in for the customer's bank app) ── */

  const phoneScreen = el("div", { class: "phone__screen" });
  let releaseFocus = null;
  const phone = el(
    "div",
    {
      class: "phone-sim",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Banking app simulator",
      hidden: true,
      onkeydown: (e) => {
        if (e.key === "Escape") closePhone();
      },
    },
    [
      el("div", { class: "phone-sim__backdrop", onclick: () => closePhone() }),
      el("div", { class: "phone" }, [
        el("div", { class: "phone__notch", "aria-hidden": "true" }),
        el("div", { class: "phone__bar" }, [
          el("span", {}, new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })),
          el("span", { class: "phone__app" }, "Demo Bank"),
          el("button", { class: "phone__close", type: "button", "aria-label": "Close simulator", onclick: () => closePhone() }, "×"),
        ]),
        phoneScreen,
      ]),
    ],
  );

  function phoneView(view) {
    if (view === "scanning") {
      phoneScreen.replaceChildren(
        el("div", { class: "phone__scan" }, [
          el("div", { class: "phone__viewfinder" }, [qrSvg(demoPayload(last.txnId, total)), el("span", { class: "phone__scanline" })]),
          el("p", {}, ["Scanning QR…", kh("កំពុងស្កេន QR…")]),
        ]),
      );
      setTimeout(() => status === "waiting" && !phone.hidden && phoneView("confirm"), 1100);
    } else if (view === "confirm") {
      const confirmBtn = el(
        "button",
        { class: "btn btn--primary btn--lg btn--full", type: "button", onclick: () => phoneView("processing") },
        [`Confirm & pay ${money(total)}`, kh("បញ្ជាក់ និងបង់ប្រាក់", { inline: true })],
      );
      phoneScreen.replaceChildren(
        el("div", { class: "phone__confirm" }, [
          el("p", { class: "phone__label" }, ["Pay to", kh("បង់ទៅ", { inline: true })]),
          el("div", { class: "phone__merchant" }, [el("img", { class: "phone__avatar", src: "images/logo/tisa-topup-192.png", alt: "" }), MERCHANT]),
          el("div", { class: "phone__amount" }, money(total)),
          el("dl", { class: "phone__rows" }, [
            el("dt", {}, ["From", kh("ពី", { inline: true })]), el("dd", {}, "Savings •••• 1234"),
            el("dt", {}, ["Reference", kh("លេខយោង", { inline: true })]), el("dd", { class: "mono" }, last.txnId.slice(-10)),
            el("dt", {}, ["Fee", kh("ថ្លៃសេវា", { inline: true })]), el("dd", {}, money(0)),
          ]),
          confirmBtn,
          el("button", { class: "btn btn--ghost btn--full", type: "button", onclick: () => closePhone() }, ["Cancel", kh("បោះបង់", { inline: true })]),
        ]),
      );
      confirmBtn.focus();
    } else if (view === "processing") {
      phoneScreen.replaceChildren(
        el("div", { class: "phone__center" }, [el("div", { class: "spinner", "aria-hidden": "true" }), el("p", {}, ["Processing…", kh("កំពុងដំណើរការ…")])]),
      );
      setTimeout(() => phoneView("done"), 1200);
    } else if (view === "done") {
      phoneScreen.replaceChildren(
        el("div", { class: "phone__center phone__done" }, [
          icon("check-circle", 56),
          el("strong", {}, ["Payment successful", kh("បង់ប្រាក់ជោគជ័យ")]),
          el("span", { class: "phone__amount phone__amount--sm" }, money(total)),
          el("p", {}, MERCHANT),
        ]),
      );
      setTimeout(() => {
        closePhone();
        markPaid();
      }, 1100);
    }
  }

  function openPhone() {
    if (status !== "waiting") return;
    phone.hidden = false;
    releaseFocus = trapFocus(phone);
    phoneView("scanning");
    phone.querySelector(".phone__close").focus();
  }

  function closePhone() {
    if (phone.hidden) return;
    phone.hidden = true;
    releaseFocus?.();
    if (status === "waiting") simulateBtn.focus();
  }

  /* ── Order details column ────────────────────────── */

  const details = el("div", { class: "gateway__details" }, [
    el("div", { class: "gateway__merchant" }, [
      el("img", { class: "gateway__merchant-logo", src: "images/logo/tisa-topup-192.png", alt: "" }),
      el("div", {}, [el("strong", {}, MERCHANT), el("div", { class: "muted mono" }, last.txnId)]),
    ]),
    el(
      "div",
      { class: "gateway__lines" },
      items.map((line) =>
        el("div", { class: "checkout-line" }, [
          el("span", {}, [el("strong", {}, `${line.quantity}× `), line.productName, el("span", { class: "muted" }, ` · ${line.denominationLabel}`)]),
          el("span", {}, money(line.unitPrice * line.quantity)),
        ]),
      ),
    ),
    el("div", { class: "summary-row" }, [el("span", {}, ["Subtotal", kh("សរុបរង", { inline: true })]), el("span", {}, money(subtotal))]),
    el("div", { class: "summary-row" }, [el("span", {}, ["Service fee", kh("ថ្លៃសេវា", { inline: true })]), el("span", {}, money(fee))]),
    el("div", { class: "summary-row summary-row--total" }, [el("span", {}, ["Total", kh("សរុប", { inline: true })]), el("span", {}, money(total))]),

    el("h3", { class: "product-page__section-title" }, ["How to pay", kh("របៀបបង់ប្រាក់", { inline: true })]),
    el("ol", { class: "gateway__steps" }, [
      el("li", {}, ["Open your mobile banking app (ABA, ACLEDA, Wing…).", kh("បើកកម្មវិធីធនាគាររបស់អ្នក (ABA, ACLEDA, Wing…)។")]),
      el("li", {}, ["Tap “Scan QR” and point your camera at the code.", kh("ចុច “Scan QR” ហើយតម្រង់កាមេរ៉ាទៅកាន់កូដ។")]),
      el("li", {}, [
        "Check the amount and confirm. This page updates automatically.",
        kh("ពិនិត្យចំនួនទឹកប្រាក់ ហើយបញ្ជាក់។ ទំព័រនេះនឹងធ្វើបច្ចុប្បន្នភាពដោយស្វ័យប្រវត្តិ។"),
      ]),
    ]),
    el("p", { class: "gateway__note" }, [
      icon("help-circle", 16),
      el("span", {}, [
        "Demo project: this QR is not a real KHQR, so no banking app can pay it. Use the simulator to finish the order.",
        kh("គម្រោងសាកល្បង៖ QR នេះមិនមែនជា KHQR ពិតទេ។ សូមប្រើទូរស័ព្ទសាកល្បងដើម្បីបញ្ចប់ការបញ្ជាទិញ។"),
      ]),
    ]),
    el("a", { class: "btn btn--outline btn--full", href: backHref }, ["Cancel payment", kh("បោះបង់ការបង់ប្រាក់", { inline: true })]),
  ]);

  const node = el("div", { class: "gateway" }, [
    el("nav", { class: "breadcrumb", "aria-label": "Breadcrumb" }, [
      el("a", { href: backHref }, items[0].productName),
      el("span", { class: "breadcrumb__sep" }, "›"),
      el("span", {}, "Payment"),
    ]),
    el("div", { class: "gateway__bar" }, [
      el("span", { class: "gateway__secure" }, [icon("shield", 16), "Secure checkout", kh("ទូទាត់ប្រកបដោយសុវត្ថិភាព", { inline: true })]),
      el("span", { class: "muted" }, ["Paying with KHQR", kh("បង់តាម KHQR", { inline: true })]),
    ]),
    el("div", { class: "gateway__grid" }, [
      el("div", { class: "gateway__pay" }, [khqrCard, statusEl, simulateBtn]),
      details,
    ]),
    phone,
  ]);

  drawQr();
  renderStatus();
  startCountdown();

  // Stop the countdown if the user navigates away.
  if (typeof MutationObserver !== "undefined") {
    const mo = new MutationObserver(() => {
      if (!node.isConnected) {
        clearInterval(countdownTimer);
        releaseFocus?.();
        mo.disconnect();
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  return node;
}
