import { RateLimiterMemory } from "rate-limiter-flexible";
import { logger } from "../shared/logger";
import { Context, Next } from "hono";

// Global rate limiter untuk semua request (contoh)
const globalLimiter = new RateLimiterMemory({
  points: 100,
  duration: 60,
});

// Rate limiter khusus untuk login (anti brute force)
const loginLimiter = new RateLimiterMemory({
  points: 5, // max 5 percobaan
  duration: 60, // reset tiap 60 detik
});

export const globalRateLimit = async (c: Context, next: Next) => {
  try {
    const ip = c.req.header("x-forwarded-for") || c.req.raw.headers.get("host");
    await globalLimiter.consume(ip || "unknown");
    await next();
  } catch {
    logger.warn(`Too many requests from IP`);
    return c.json({ error: "Too Many Requests" }, 429);
  }
};

export const loginRateLimit = async (c: Context, next: Next) => {
  try {
    const ip = c.req.header("x-forwarded-for") || c.req.raw.headers.get("host");
    await loginLimiter.consume(ip || "unknown");
    await next();
  } catch {
    logger.warn(`Login brute-force attempt detected`);
    return c.json({ error: "Too Many Login Attempts" }, 429);
  }
};
