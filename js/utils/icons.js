/**
 * SVG icon system — replaces all emoji with clean vector icons.
 * Icons use a 24×24 viewBox with 2px stroke, round caps/joins.
 */

const PATHS = {
  /* ── Game categories ─────────────────────────────────── */
  swords:
    '<path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/>' +
    '<path d="M9.5 6.5 21 18v3h-3L6.5 9.5"/><path d="M5 8l4-4"/>',
  parachute:
    '<path d="M12 2a10 10 0 0 0-10 10h20A10 10 0 0 0 12 2z"/>' +
    '<path d="M12 12v10"/><path d="M9 22h6"/>' +
    '<path d="M7.5 12A4.5 4.5 0 0 1 12 7.5a4.5 4.5 0 0 1 4.5 4.5"/>',
  compass:
    '<circle cx="12" cy="12" r="10"/>' +
    '<polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  target:
    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  dice:
    '<rect x="2" y="2" width="20" height="20" rx="3"/>' +
    '<circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="16" cy="8" r="1.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="8" cy="16" r="1.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none"/>' +
    '<circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/>',

  /* ── Product icons ───────────────────────────────────── */
  diamond:
    '<path d="M6 3h12l4 6-10 13L2 9z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
  crosshair:
    '<circle cx="12" cy="12" r="10"/>' +
    '<line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/>' +
    '<line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/>',
  flame:
    '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  sparkles:
    '<path d="m12 3 1.91 5.81a2 2 0 0 0 1.28 1.28L21 12l-5.81 1.91a2 2 0 0 0-1.28 1.28L12 21l-1.91-5.81a2 2 0 0 0-1.28-1.28L3 12l5.81-1.91a2 2 0 0 0 1.28-1.28L12 3z"/>' +
    '<path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
  star:
    '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  shield:
    '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  gamepad:
    '<line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/>' +
    '<line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/>' +
    '<path d="M17.32 5H6.68a4 4 0 0 0-3.98 3.59c-.01.05-.01.1-.02.15C2.6 9.42 2 14.46 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.41-1.41A2 2 0 0 1 9.83 16h4.34a2 2 0 0 1 1.41.59L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.54-.6-6.58-.69-7.26l-.02-.15A4 4 0 0 0 17.32 5z"/>',
  cube:
    '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>' +
    '<polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
  castle:
    '<path d="M22 20v-9H2v9"/><path d="M2 11V6h4v2h4V6h4v2h4V6h4v5"/>' +
    '<path d="M10 14v6"/><path d="M14 14v6"/><path d="M2 20h20"/>',

  /* ── Payment methods ─────────────────────────────────── */
  "credit-card":
    '<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
  smartphone:
    '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
  building:
    '<rect x="4" y="2" width="16" height="20"/><path d="M9 22v-4h6v4"/>' +
    '<path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/>' +
    '<path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/>' +
    '<path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
  send:
    '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  wallet:
    '<path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/>' +
    '<path d="M4 6v12a2 2 0 0 0 2 2h14v-4"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/>',

  /* ── UI chrome ───────────────────────────────────────── */
  "shopping-cart":
    '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>' +
    '<path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  clock:
    '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  "file-text":
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
    '<polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/>' +
    '<line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>',
  receipt:
    '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/>' +
    '<path d="M8 10h8"/><path d="M8 14h4"/>',
  "help-circle":
    '<circle cx="12" cy="12" r="10"/>' +
    '<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  search:
    '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  check:
    '<polyline points="20 6 9 17 4 12"/>',
  "check-circle":
    '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  zap:
    '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  satellite:
    '<path d="M13 7 8 2 2 8l5 5"/><path d="m16 11 5 5-6 6-5-5"/>' +
    '<path d="m8 13 4 4"/><path d="m2.5 21.5 3-3"/>' +
    '<path d="M17 7a4.97 4.97 0 0 1 0 7"/><path d="M20 4a8.95 8.95 0 0 1 0 12.6"/>',

  /* ── Navigation ──────────────────────────────────────── */
  "arrow-right":
    '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  "arrow-left":
    '<path d="M19 12H5"/><path d="m11 6-6 6 6 6"/>',
  user:
    '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
};

/**
 * Create an SVG icon element.
 *
 * @param {string} name  — key from the PATHS map
 * @param {number} [size=24] — width & height in px
 * @returns {SVGSVGElement}
 */
export function icon(name, size = 24) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("icon");
  svg.innerHTML = PATHS[name] || PATHS["help-circle"];
  return svg;
}
