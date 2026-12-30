const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED = 5000;
const requests = new Map<string, number[]>();

/**
 * Best-effort limit held in memory, so each server instance counts separately.
 * Move this to a shared store if the form starts attracting real abuse.
 */
export function isRateLimited(key: string, now = Date.now()) {
  if (requests.size > MAX_TRACKED) requests.clear();
  const recent = (requests.get(key) ?? []).filter(
    (time) => now - time < WINDOW_MS,
  );
  if (recent.length >= MAX_REQUESTS) return true;
  requests.set(key, [...recent, now]);
  return false;
}
