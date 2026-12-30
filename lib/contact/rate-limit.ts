import { createHash, randomUUID } from "node:crypto";

/**
 * Contact endpoint rate limiter: maximum 5 requests per IP within 10 minutes.
 *
 * Store strategy:
 * 1. Production / multi-instance deployments:
 *    Configure UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN to use an
 *    atomic Redis Sorted Set sliding-window script shared across all instances.
 * 2. Development-only / single-process fallback:
 *    When Upstash Redis credentials are not provided, this module falls back to
 *    an in-memory Map stored on globalThis. This fallback is scoped to a single
 *    Node.js process and MUST NOT be relied upon across horizontally scaled or
 *    ephemeral serverless instances.
 */

export const RATE_LIMIT_MAX_REQUESTS = 5;
export const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

const MAX_MEMORY_ENTRIES = 10_000;
const REDIS_TIMEOUT_MS = 3_000;

export type RateLimitStoreKind = "upstash-redis" | "memory-fallback";

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
  store: RateLimitStoreKind;
}

const SLIDING_WINDOW_LUA = `
local key = KEYS[1]
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])
local member = ARGV[4]
local windowStart = now - window

redis.call('ZREMRANGEBYSCORE', key, '-inf', windowStart)
local current = redis.call('ZCARD', key)

if current >= limit then
  local oldest = redis.call('ZRANGE', key, 0, 0, 'WITHSCORES')
  local resetAt = now + window
  if oldest and oldest[2] then
    resetAt = tonumber(oldest[2]) + window
  end
  return {0, 0, resetAt}
end

redis.call('ZADD', key, now, member)
redis.call('PEXPIRE', key, window)
local remaining = limit - (current + 1)
local oldest = redis.call('ZRANGE', key, 0, 0, 'WITHSCORES')
local resetAt = now + window
if oldest and oldest[2] then
  resetAt = tonumber(oldest[2]) + window
end
return {1, remaining, resetAt}
`;

interface MemoryStoreState {
  entries: Map<string, number[]>;
  warnedProductionFallback: boolean;
}

declare global {
  // eslint-disable-next-line no-var
  var __portfolioContactRateLimit: MemoryStoreState | undefined;
}

function getMemoryStore(): MemoryStoreState {
  if (!globalThis.__portfolioContactRateLimit) {
    globalThis.__portfolioContactRateLimit = {
      entries: new Map<string, number[]>(),
      warnedProductionFallback: false,
    };
  }
  return globalThis.__portfolioContactRateLimit;
}

const IP_TOKEN_REGEX = /^[a-fA-F0-9:.,%\-\[\]]{2,64}$/;

function normalizeIpCandidate(rawValue: string | null): string | null {
  if (!rawValue) {
    return null;
  }

  const first = rawValue.split(",")[0]?.trim();
  if (!first) {
    return null;
  }

  // Strip port suffix from IPv4 addresses like "203.0.113.10:54321"
  let candidate = first;
  if (candidate.includes(".") && candidate.includes(":") && !candidate.startsWith("[")) {
    candidate = candidate.split(":")[0] ?? candidate;
  } else if (candidate.startsWith("[")) {
    const closingIdx = candidate.indexOf("]");
    if (closingIdx > 1) {
      candidate = candidate.slice(1, closingIdx);
    }
  }

  if (!IP_TOKEN_REGEX.test(candidate)) {
    return null;
  }

  return candidate.toLowerCase();
}

export function extractClientIp(headers: Headers): string {
  const candidates = [
    headers.get("cf-connecting-ip"),
    headers.get("x-vercel-forwarded-for"),
    headers.get("x-real-ip"),
    headers.get("x-forwarded-for"),
  ];

  for (const raw of candidates) {
    const normalized = normalizeIpCandidate(raw);
    if (normalized) {
      return normalized;
    }
  }

  return "unknown";
}

function hashIpKey(ip: string): string {
  const digest = createHash("sha256").update(ip).digest("hex").slice(0, 32);
  return `portfolio:contact:rl:${digest}`;
}

function checkMemoryRateLimit(key: string, now: number): RateLimitResult {
  const state = getMemoryStore();

  if (process.env.NODE_ENV === "production" && !state.warnedProductionFallback) {
    state.warnedProductionFallback = true;
    console.warn(
      "[contact/rate-limit] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are not configured. " +
        "Falling back to single-process in-memory rate limiting. Configure Upstash Redis for multi-instance deployments."
    );
  }

  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const existing = state.entries.get(key) ?? [];
  const activeTimestamps = existing.filter((ts) => ts > windowStart);

  if (activeTimestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    state.entries.set(key, activeTimestamps);
    const oldest = activeTimestamps[0] ?? now;
    const resetAt = oldest + RATE_LIMIT_WINDOW_MS;
    const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - now) / 1000));

    return {
      allowed: false,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining: 0,
      resetAt,
      retryAfterSeconds,
      store: "memory-fallback",
    };
  }

  activeTimestamps.push(now);

  // Evict stale or oldest keys if the fallback map grows too large
  if (state.entries.size >= MAX_MEMORY_ENTRIES && !state.entries.has(key)) {
    for (const [entryKey, timestamps] of state.entries.entries()) {
      const latest = timestamps[timestamps.length - 1] ?? 0;
      if (latest <= windowStart) {
        state.entries.delete(entryKey);
      }
      if (state.entries.size < MAX_MEMORY_ENTRIES) {
        break;
      }
    }
    if (state.entries.size >= MAX_MEMORY_ENTRIES) {
      const oldestKey = state.entries.keys().next().value;
      if (oldestKey) {
        state.entries.delete(oldestKey);
      }
    }
  }

  state.entries.set(key, activeTimestamps);
  const oldest = activeTimestamps[0] ?? now;
  const resetAt = oldest + RATE_LIMIT_WINDOW_MS;

  return {
    allowed: true,
    limit: RATE_LIMIT_MAX_REQUESTS,
    remaining: Math.max(0, RATE_LIMIT_MAX_REQUESTS - activeTimestamps.length),
    resetAt,
    retryAfterSeconds: 0,
    store: "memory-fallback",
  };
}

async function checkUpstashRedisRateLimit(
  redisUrl: string,
  redisToken: string,
  key: string,
  now: number
): Promise<RateLimitResult | null> {
  const member = `${now}-${randomUUID()}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REDIS_TIMEOUT_MS);

  try {
    const response = await fetch(redisUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        "EVAL",
        SLIDING_WINDOW_LUA,
        "1",
        key,
        String(now),
        String(RATE_LIMIT_WINDOW_MS),
        String(RATE_LIMIT_MAX_REQUESTS),
        member,
      ]),
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      console.error(`[contact/rate-limit] Upstash Redis returned HTTP ${response.status}`);
      return null;
    }

    const payload = (await response.json()) as { result?: unknown; error?: string };
    if (payload.error || !Array.isArray(payload.result) || payload.result.length < 3) {
      console.error("[contact/rate-limit] Unexpected Upstash Redis payload:", payload.error ?? payload);
      return null;
    }

    const allowed = Number(payload.result[0]) === 1;
    const remaining = Math.max(0, Number(payload.result[1]) || 0);
    const resetAt = Number(payload.result[2]) || now + RATE_LIMIT_WINDOW_MS;
    const retryAfterSeconds = allowed ? 0 : Math.max(1, Math.ceil((resetAt - now) / 1000));

    return {
      allowed,
      limit: RATE_LIMIT_MAX_REQUESTS,
      remaining,
      resetAt,
      retryAfterSeconds,
      store: "upstash-redis",
    };
  } catch (error) {
    console.error("[contact/rate-limit] Upstash Redis request failed; using in-memory fallback:", error);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function checkContactRateLimit(headers: Headers): Promise<RateLimitResult> {
  const ip = extractClientIp(headers);
  const key = hashIpKey(ip);
  const now = Date.now();

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (redisUrl && redisToken) {
    const sharedResult = await checkUpstashRedisRateLimit(redisUrl, redisToken, key, now);
    if (sharedResult) {
      return sharedResult;
    }
  }

  return checkMemoryRateLimit(key, now);
}

export function buildRateLimitHeaders(result: RateLimitResult): Record<string, string> {
  const headers: Record<string, string> = {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(Math.ceil(result.resetAt / 1000)),
  };

  if (!result.allowed && result.retryAfterSeconds > 0) {
    headers["Retry-After"] = String(result.retryAfterSeconds);
  }

  return headers;
}
