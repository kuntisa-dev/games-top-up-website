import { $, $$ } from "../utils/dom.js";
import { toggleTheme } from "../store.js";
import { currentPath } from "../router.js";
import { TELEGRAM_URL } from "../config.js";

export function setupHeader() {
  $("#theme-toggle")?.addEventListener("click", toggleTheme);

  const menuBtn = $("#menu-btn");
  const nav = document.querySelector(".site-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    // close mobile nav on link click
    nav.addEventListener("click", (e) => {
      if (e.target instanceof HTMLAnchorElement) {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  for (const link of $$("[data-telegram]")) link.href = TELEGRAM_URL;

  const yearEl = $("#footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

export function updateActiveNav() {
  const path = currentPath();
  // Page type on <body> lets CSS adapt per page (e.g. hide the tab bar where the Pay bar sits).
  document.body.dataset.route = path.split("/")[1] || "home";
  for (const link of $$(".site-nav a, .tab-bar a")) {
    const key = link.getAttribute("data-nav");
    const href = link.getAttribute("href") || "";
    let isActive = false;
    if (key === "home") isActive = path === "/";
    else if (key === "catalog") isActive = path.startsWith("/category") || path.startsWith("/product");
    else if (key === "orders") isActive = path.startsWith("/orders");
    else isActive = href === "#" + path;
    link.classList.toggle("is-active", isActive);
  }
}
