import { $, el, mount } from "../utils/dom.js";
import { products } from "../data/products.js";

/** How many game shortcuts the footer shows. */
const FOOTER_GAMES = 6;

/** Fill the footer's "Top up now" row with the most popular games. */
export function setupFooter() {
  const list = $("#footer-games");
  if (!list) return;
  const popular = products
    .filter((p) => p.thumbnail)
    .sort((a, b) => Number((b.badges || []).includes("hot")) - Number((a.badges || []).includes("hot")))
    .slice(0, FOOTER_GAMES);
  mount(
    list,
    ...popular.map((p) =>
      el("a", { class: "footer-game", href: `#/product/${p.id}`, title: p.name, "aria-label": `Top up ${p.name}` }, [
        el("img", { src: p.thumbnail, alt: "", loading: "lazy", width: 44, height: 44 }),
      ]),
    ),
  );
}
