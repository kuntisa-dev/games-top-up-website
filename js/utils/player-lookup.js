/**
 * Player ID check — DEMO ONLY.
 *
 * Real top-up stores send the ID to their own server, which asks the game
 * publisher (or a reseller such as UniPin / SEAGM / Smile.one) for the account's
 * nickname. That needs a reseller API key kept secret on a backend.
 *
 * This file fakes that answer so the page behaves like a real store. To go
 * live, replace the body of `lookupPlayer` with a call to your backend, e.g.:
 *
 *   const res = await fetch(`/api/check-player?game=${product.id}&id=${fields.userId}&zone=${fields.zoneId ?? ""}`);
 *   return await res.json(); // { found: true, nickname: "..." } or { found: false }
 */

const FIRST = ["Shadow", "Neon", "Royal", "Storm", "Lucky", "Silent", "Golden", "Angkor", "Mekong", "Night", "Blaze", "Frost"];
const SECOND = ["King", "Tiger", "Sniper", "Hunter", "Wolf", "Dragon", "Ninja", "Ace", "Rider", "Mage", "Knight", "Ghost"];

/** Small stable hash so the same ID always gets the same fake nickname. */
function hash(text) {
  let h = 2166136261;
  for (const ch of text) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Look up the in-game nickname for an account.
 *
 * Demo rule for "not found": an ID made of one repeated digit (e.g. 11111111),
 * so testers can see the error state.
 *
 * @param {{ id: string }} product
 * @param {Record<string, string>} fields  e.g. { userId, zoneId } or { userId, server }
 * @returns {Promise<{ found: true, nickname: string } | { found: false }>}
 */
export function lookupPlayer(product, fields) {
  const id = String(fields.userId || "").trim();
  const key = `${product.id}|${id}|${fields.zoneId || fields.server || ""}`;
  const delay = 700 + (hash(key) % 500); // feels like a network call

  return new Promise((resolve) => {
    setTimeout(() => {
      if (!id || /^(\d)\1+$/.test(id)) {
        resolve({ found: false });
        return;
      }
      const h = hash(key);
      const nickname = `${FIRST[h % FIRST.length]}${SECOND[(h >>> 8) % SECOND.length]}${(h >>> 16) % 100}`;
      resolve({ found: true, nickname });
    }, delay);
  });
}
