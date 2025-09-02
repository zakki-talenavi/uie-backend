import type { Context, Next } from "hono";
import { jwtService } from "../shared/jwt";
import { authRepository } from "../modules/users/infrastructure/repositories/AuthRepositoryFunction";

export const authMiddleware = async (c: Context, next: Next) => {
  const authHeader = c.req.header("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return c.json({ success: false, message: "Unauthorized" }, 401);
  }

  const token = authHeader.split(" ")[1];
  const payload = jwtService.verify(token);
  if (!payload) {
    return c.json({ success: false, message: "Invalid token" }, 401);
  }

  const dbToken = await authRepository.findToken(token);
  if (!dbToken) {
    return c.json({ success: false, message: "Token revoked" }, 401);
  }

  c.set("user", payload);
  await next();
};
