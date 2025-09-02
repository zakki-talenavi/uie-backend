import { Hono } from "hono";
import { validate } from "../../../../middlewares/validate";
import { UserController } from "../controllers/UserController";
import { loginRateLimit } from "../../../../middlewares/rateLimiter";
import { AuthController } from "../controllers/AuthController";
import { LoginUserSchema, RegisterUserSchema } from "../../validation";
import { authMiddleware } from "../../../../middlewares/auth";
import { rbacMiddleware } from "../../../../middlewares/rbacMiddleware";

const userRoutes = new Hono();

userRoutes.post(
  "/register",
  validate(RegisterUserSchema),
  UserController.register
);

userRoutes.post(
  "/login",
  validate(LoginUserSchema),
  loginRateLimit,
  AuthController.login
);
userRoutes.get(
  "/me",
  authMiddleware,
  // rbacMiddleware("create_order"),
  AuthController.me
);

userRoutes.post("/logout", authMiddleware, AuthController.logout);

export default userRoutes;
