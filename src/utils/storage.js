/**
 * Safely read JSON data from localStorage.
 * Returns the provided fallback value if the key is missing or parsing fails.
 */
export function readJson(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

/**
 * Safely write JSON data to localStorage.
 * Swallows errors so the app can continue to work in privacy modes.
 */
export function writeJson(key, value) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors (e.g., quota exceeded or restricted environments).
  }
}

