/**
 * Minimal in-memory sliding-window limiter. Fine for a single instance.
 * On serverless/multi-instance hosting (e.g. Vercel) swap this for a shared
 * store such as Upstash Redis — the `allow()` signature stays the same.
 */
const hits = new Map<string, number[]>();

export function allow(key: string, limit = 5, windowMs = 10 * 60 * 1000, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  return true;
}

export function resetRateLimit() {
  hits.clear();
}
