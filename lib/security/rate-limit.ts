import "server-only";

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

interface RateLimitOptions {
  limit: number;
  windowMs: number;
}

interface RateLimitResult {
  success: boolean;
  remaining: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

let callsSinceCleanup = 0;

function cleanupExpiredEntries(now: number): void {
  for (const [key, entry] of store.entries()) {
    if (now >= entry.resetAt) {
      store.delete(key);
    }
  }
}

export function rateLimit(
  identifier: string,
  { limit, windowMs }: RateLimitOptions,
): RateLimitResult {
  const now = Date.now();

  callsSinceCleanup += 1;

  if (callsSinceCleanup >= 100) {
    cleanupExpiredEntries(now);
    callsSinceCleanup = 0;
  }

  const entry = store.get(identifier);

  if (!entry || now >= entry.resetAt) {
    const resetAt = now + windowMs;

    store.set(identifier, {
      count: 1,
      resetAt,
    });

    return {
      success: true,
      remaining: limit - 1,
      resetAt,
    };
  }

  if (entry.count >= limit) {
    return {
      success: false,
      remaining: 0,
      resetAt: entry.resetAt,
    };
  }

  entry.count += 1;

  return {
    success: true,
    remaining: limit - entry.count,
    resetAt: entry.resetAt,
  };
}
