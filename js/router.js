/**
 * Tiny hash router.
 *
 * Routes are registered like:
 *   register("/category/:id", (params, query) => Node)
 *
 * URLs look like `#/category/games` or `#/product/mlbb-diamonds`.
 */

const routes = [];
let notFound = () => null;

/**
 * Convert a route pattern (e.g. "/category/:id") into a RegExp and param names.
 */
function compile(pattern) {
  const keys = [];
  const re = new RegExp(
    "^" +
      pattern
        .replace(/\//g, "\\/")
        .replace(/:([A-Za-z0-9_]+)/g, (_, k) => {
          keys.push(k);
          return "([^\\/?#]+)";
        }) +
      "$",
  );
  return { re, keys };
}

export function register(pattern, handler) {
  const { re, keys } = compile(pattern);
  routes.push({ pattern, re, keys, handler });
}

export function setNotFound(handler) {
  notFound = handler;
}

export function navigate(path) {
  if (location.hash === "#" + path) {
    handleRoute();
  } else {
    location.hash = "#" + path;
  }
}

function parseHash() {
  let hash = location.hash || "#/";
  if (!hash.startsWith("#")) hash = "#" + hash;
  const raw = hash.slice(1) || "/";
  const [pathPart, queryPart = ""] = raw.split("?");
  const path = pathPart.startsWith("/") ? pathPart : "/" + pathPart;
  const query = Object.fromEntries(new URLSearchParams(queryPart));
  return { path, query };
}

let outlet = null;
let onRender = null;

export function start({ mountEl, onRender: onRenderCb }) {
  outlet = mountEl;
  onRender = onRenderCb || null;
  window.addEventListener("hashchange", handleRoute);
  handleRoute();
}

function handleRoute() {
  if (!outlet) return;
  const { path, query } = parseHash();
  for (const route of routes) {
    const match = route.re.exec(path);
    if (match) {
      const params = Object.fromEntries(route.keys.map((k, i) => [k, decodeURIComponent(match[i + 1])]));
      const node = route.handler(params, query);
      renderNode(node, path);
      return;
    }
  }
  renderNode(notFound(), path);
}

function renderNode(node, path) {
  if (!outlet) return;
  outlet.replaceChildren();
  if (node) outlet.append(node);
  outlet.scrollIntoView({ block: "start", behavior: "auto" });
  window.scrollTo({ top: 0, behavior: "auto" });
  if (onRender) onRender(path);
}

export function currentPath() {
  return parseHash().path;
}
