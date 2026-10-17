import { $, el, mount } from "../utils/dom.js";
import { icon } from "../utils/icons.js";
import { kh } from "../utils/kh.js";
import { navigate } from "../router.js";

/**
 * "← Back" button shown above every page except Home.
 *
 * It uses the browser's history when the previous page was inside the site.
 * When the page was opened directly (no in-site history), it goes to a parent
 * page instead of leaving the site.
 */

const visited = []; // in-site paths, oldest first

/** Where Back goes when there's no in-site page to return to. */
function parentOf(path) {
  if (path.startsWith("/product/")) return "/category/all";
  if (path.startsWith("/receipt/")) return "/orders";
  return "/";
}

function goBack(path) {
  // A finished payment can't be revisited, so the receipt always returns to Orders.
  if (path.startsWith("/receipt/") || visited.length < 2) {
    navigate(parentOf(path));
  } else {
    history.back();
  }
}

/** Call after every route render. */
export function updateBackButton(path) {
  // Returning to the page before this one means the user went back: pop instead of push.
  if (visited.length >= 2 && visited[visited.length - 2] === path) visited.pop();
  else if (visited[visited.length - 1] !== path) visited.push(path);

  const bar = $("#back-bar");
  if (!bar) return;
  bar.hidden = path === "/";
  if (bar.hidden) return;
  mount(
    bar,
    el("button", { class: "btn btn--ghost back-btn", type: "button", onclick: () => goBack(path) }, [
      icon("arrow-left", 16),
      "Back",
      kh("ត្រឡប់ក្រោយ", { inline: true }),
    ]),
  );
}
