import { el } from "../utils/dom.js";

export function renderAbout() {
  return el("section", { class: "about-section" }, [
    el("h1", {}, "About TopUp"),
    el(
      "p",
      {},
      "TopUp is a student demo project that simulates a game top-up store. It's built entirely with vanilla HTML, CSS, and JavaScript — no frameworks, no build step, no backend.",
    ),
    el("h2", { class: "product-page__section-title" }, "How it works"),
    el("ul", {}, [
      el("li", {}, "Pick a game from the catalog (Mobile Legends, PUBG, Free Fire, Genshin, and more)."),
      el("li", {}, "Choose how many in-game currency you want. Larger denominations include bonus credits."),
      el("li", {}, "Enter your Player ID and add the order to your cart."),
      el("li", {}, "Check out with a simulated payment method — KHQR, ABA, Wing, card, or wallet."),
      el("li", {}, "Receive an instant transaction receipt. Order history is saved locally on your device."),
    ]),
    el("h2", { class: "product-page__section-title" }, "Tech stack"),
    el("ul", {}, [
      el("li", {}, "HTML5 semantic markup with full keyboard navigation."),
      el("li", {}, "Modern CSS — Grid, Flexbox, custom properties, color-mix, container-aware sizing."),
      el("li", {}, "JavaScript modules with a custom reactive store, hash router, and DOM helpers."),
      el("li", {}, "Persistence via localStorage — your cart and orders survive a page refresh."),
      el("li", {}, "Fully responsive layout with mobile-first breakpoints."),
      el("li", {}, "Dark / light mode with smooth theme switching."),
    ]),
    el(
      "p",
      { class: "muted", style: { marginTop: "32px" } },
      "No real payments are processed. Built for a web development course assignment.",
    ),
  ]);
}
