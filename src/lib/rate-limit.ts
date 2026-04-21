import { Redis } from "@upstash/redis";
import { env } from "@/lib/env";

type RateLimitOptions = {
  key: string;
  limit: number;
  windowSeconds: number;
};

type RateLimitResult = {
  success: boolean;
  remaining: number;
  resetAt: Date;
};

const localStore = new Map<string, { count: number; expiresAt: number }>();

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null;

async function consumeLocalStore({
  key,
  limit,
  windowSeconds,
}: RateLimitOptions): Promise<RateLimitResult> {
  const now = Date.now();
  const current = localStore.get(key);

  if (!current || current.expiresAt <= now) {
    localStore.set(key, { count: 1, expiresAt: now + windowSeconds * 1000 });
    return {
      success: true,
      remaining: limit - 1,
      resetAt: new Date(now + windowSeconds * 1000),
    };
  }

  current.count += 1;
  localStore.set(key, current);

  return {
    success: current.count <= limit,
    remaining: Math.max(0, limit - current.count),
    resetAt: new Date(current.expiresAt),
  };
}

export async function enforceRateLimit(options: RateLimitOptions): Promise<RateLimitResult> {
  if (!redis) {
    if (env.isStrictProduction) {
      throw new Error("[Rate Limit Error] Redis is not configured in production.");
    }
    return consumeLocalStore(options);
  }

  const bucketKey = `rate-limit:${options.key}`;
  const total = await redis.incr(bucketKey);

  if (total === 1) {
    await redis.expire(bucketKey, options.windowSeconds);
  }

  const ttl = await redis.ttl(bucketKey);
  const resetAt = new Date(Date.now() + Math.max(ttl, 0) * 1000);

  return {
    success: total <= options.limit,
    remaining: Math.max(0, options.limit - total),
    resetAt,
  };
}
