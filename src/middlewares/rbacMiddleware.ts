import type { Context, Next } from "hono";
import { authRepository } from "../modules/users/infrastructure/repositories/AuthRepositoryFunction";
import { logger } from "../shared/logger";

export const rbacMiddleware = (requiredPermission: string) => {
  return async (c: Context, next: Next) => {
    const user = c.get("user");
    if (!user) {
      return c.json({ success: false, message: "Unauthorized" }, 401);
    }

    // Ambil role dan permissions dari repository
    const roleData = await authRepository.getUserRole(user.id);
    if (!roleData) {
      return c.json({ success: false, message: "No role assigned" }, 403);
    }

    logger.info("User Role Data:", user.id);

    // roleData sudah { role, permissions }
    if (!roleData.permissions.includes(requiredPermission)) {
      return c.json({ success: false, message: "Forbidden" }, 403);
    }

    await next();
  };
};
