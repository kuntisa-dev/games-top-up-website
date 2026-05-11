import { el } from "../utils/dom.js";

export function renderNotFound() {
  return el("div", { class: "empty-state" }, [
    el("div", { class: "empty-state__icon" }, "🛰️"),
    el("div", { class: "empty-state__title" }, "Page not found"),
    el("p", {}, "The page you're looking for has drifted into deep space."),
    el("a", { class: "btn btn--primary", href: "#/" }, "Back to home"),
  ]);
}
