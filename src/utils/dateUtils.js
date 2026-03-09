/**
 * Return today's date in YYYY-MM-DD format.
 */
export function getTodayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * Return an array of YYYY-MM-DD strings for the last `days` days
 * (including today), ordered from oldest to newest.
 */
export function getLastDaysKeys(days) {
  const result = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    result.push(`${year}-${month}-${day}`);
  }
  return result;
}

/**
 * Convert a 24h HH:MM string (e.g. "14:30") to 12h format (e.g. "2:30 PM").
 */
export function formatTime12h(value) {
  if (!value || typeof value !== "string" || !value.includes(":")) return value || "";
  const [hStr, mStr] = value.split(":");
  const hours = parseInt(hStr, 10);
  if (Number.isNaN(hours)) return value;
  const suffix = hours >= 12 ? "PM" : "AM";
  const h12 = hours % 12 || 12;
  return `${h12}:${mStr} ${suffix}`;
}


