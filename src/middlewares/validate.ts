import { ZodError, ZodObject } from "zod";
import type { Context, Next } from "hono";

export const validate = (schema: ZodObject<any>) => {
  return async (c: Context, next: Next) => {
    try {
      // Ambil body dari sanitize middleware kalau ada
      let body: Record<string, any> = c.get("sanitizedBody") || {};

      const contentType = c.req.header("content-type") || "";

      // Kalau sanitize belum jalan, fallback ambil dari req
      if (!body || Object.keys(body).length === 0) {
        if (contentType.includes("application/json")) {
          body = await c.req.json();
        } else if (
          contentType.includes("multipart/form-data") ||
          contentType.includes("application/x-www-form-urlencoded")
        ) {
          body = await c.req.parseBody();
        }
      }
      const parsed = schema.parse(body);
      c.set("validated", parsed);

      await next();
    } catch (err) {
      if (err instanceof ZodError) {
        return c.json(
          {
            success: false,
            errors: err.issues.map((e) => ({
              path: e.path.join("."),
              message: e.message,
            })),
          },
          400
        );
      }
      throw err;
    }
  };
};
