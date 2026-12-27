type Entry = { count: number; resetAt: number };
const globalForRateLimit = globalThis as typeof globalThis & {
  lintasaRateLimits?: Map<string, Entry>;
};
const requests = globalForRateLimit.lintasaRateLimits ?? new Map<string, Entry>();
if (process.env.NODE_ENV !== "production") globalForRateLimit.lintasaRateLimits = requests;

export function allowRequest(key: string, limit = 20, windowMs = 60_000): boolean {
  const now = Date.now();
  const current = requests.get(key);
  if (!current || current.resetAt <= now) {
    requests.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}

export function clientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}
