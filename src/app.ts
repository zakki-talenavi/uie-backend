import { Hono } from "hono";
import nodeCron from "node-cron";
import { cleanupTokens } from "./job/cleanupTokens";
import { corsMiddleware } from "./middlewares/cors";
import { errorHandler } from "./middlewares/errorHandler";
import { globalRateLimit } from "./middlewares/rateLimiter";
import { sanitizeMiddleware } from "./middlewares/sanitize";
import userRoutes from "./modules/users/interfaces/routes/userRoutes";
import { logger } from "./shared/logger";
import { supabase } from "./shared/supabaseClient";
import { formatDate, localeID } from "./utils/date";

const app = new Hono();

app.onError(errorHandler);

app.use("*", corsMiddleware());

app.use("*", globalRateLimit);
// Sanitization
app.use("*", sanitizeMiddleware);

// ✅ Global Error Handler
app.use("*", async (c, next) => {
  const start = Date.now();
  await next();

  const status = c.res.status;
  const method = c.req.method;
  const url = c.req.path;
  const duration = Date.now() - start;

  const level = getLogLevel(status);
  logger.log(level, `${status} ${method} ${url} - ${duration}ms`);
});

app.get("/", (c) =>
  c.text(`Welcome to UIE API, Hari ini adalah ${formatDate(new Date(), "d MMMM yyyy", localeID)}`),
);

// Liveness probe
app.get("/health", (c) => {
  return c.json({ status: "ok", uptime: process.uptime() });
});

// Readiness probe
app.get("/ready", async (c) => {
  try {
    const { error } = await supabase.from("users").select("id").limit(1);
    if (error) {
      return c.json({ status: "error", db: "unreachable" }, 500);
    }
    return c.json({ status: "ok", db: "connected" });
  } catch (err) {
    return c.json({ status: "error", message: (err as Error).message }, 500);
  }
});

app.route("/users", userRoutes);

// Jalankan cron job tiap jam 2 pagi
nodeCron.schedule("0 2 * * *", async () => {
  console.log("Cleanup token job running...");
  await cleanupTokens();
});

export default app;

// +------------------------------------------------------+
// | Function to determine log level based on status code |
// +------------------------------------------------------+

const statusRules = [
  { min: 500, level: "error" },
  { min: 400, level: "warn" },
  { min: 300, level: "http" },
  { min: 200, level: "info" },
  { min: 100, level: "verbose" },
] as const;

function getLogLevel(status: number): "error" | "warn" | "info" | "http" | "verbose" {
  const rule = statusRules.find((r) => status >= r.min);
  return rule ? rule.level : "verbose";
}
