import type { MiddlewareHandler } from "hono";
import { cors } from "hono/cors";

const allowedOrigins = ["http://localhost:3000"];

export const corsMiddleware = (): MiddlewareHandler => {
  return cors({
    origin: (origin) => {
      if (!origin) return ""; // non-browser clients (curl/Postman)
      return allowedOrigins.includes(origin) ? origin : "";
    },
    allowMethods: ["GET", "POT", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    maxAge: 600,
  });
};
