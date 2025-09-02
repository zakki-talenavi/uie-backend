import type { MiddlewareHandler } from "hono";
import xss from "xss";

// Fungsi bantu: trim dan escape
function sanitizeValue(value: unknown): unknown {
  if (typeof value === "string") {
    return xss(value.trim());
  }
  if (Array.isArray(value)) {
    return value.map(sanitizeValue);
  }
  if (typeof value === "object" && value !== null) {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, sanitizeValue(v)])
    );
  }
  return value;
}

export const sanitizeMiddleware: MiddlewareHandler = async (c, next) => {
  try {
    if (c.req.header("content-type")?.includes("application/json")) {
      const body = await c.req.json();
      const sanitized = sanitizeValue(body);
      c.set("sanitizedBody", sanitized);
    }
  } catch {
    // kalau bukan JSON / tidak ada body, abaikan
  }
  await next();
};
