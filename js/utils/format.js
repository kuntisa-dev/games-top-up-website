const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
});

/** Format a USD price. */
export function money(value) {
  return USD.format(Number(value) || 0);
}

const KHR_PER_USD = 4100; // fixed demo rate
const KHR = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

/** Approximate a USD amount in riel, rounded to 100 like Cambodian cash prices. */
export function riel(usd) {
  return `${KHR.format(Math.round((Number(usd) * KHR_PER_USD) / 100) * 100)} KHR`;
}

/** Format a relative date (e.g. "3 minutes ago"). */
export function timeAgo(timestamp) {
  const diff = Date.now() - timestamp;
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(timestamp).toLocaleDateString();
}

/** Format a date in long form. */
export function longDate(timestamp) {
  return new Date(timestamp).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

