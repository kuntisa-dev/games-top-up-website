import { el } from "../utils/dom.js";
import { icon } from "../utils/icons.js";
import { kh } from "../utils/kh.js";

export function renderNotFound() {
  return el("div", { class: "empty-state" }, [
    el("div", { class: "empty-state__icon" }, icon("satellite", 32)),
    el("div", { class: "empty-state__title" }, ["Page not found", kh("រកមិនឃើញទំព័រនេះទេ")]),
    el("p", {}, ["The page you're looking for has drifted into deep space.", kh("ទំព័រដែលអ្នកកំពុងស្វែងរកមិនមានទេ។")]),
    el("a", { class: "btn btn--primary", href: "#/" }, ["Back to home", kh("ត្រឡប់ទៅទំព័រដើម", { inline: true })]),
  ]);
}
