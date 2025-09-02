import { sendError, sendResponse } from "@/middlewares/responseWrapper";
import { Context } from "hono";
import { jwtService } from "../../../../shared/jwt";
import { authRepository } from "../../infrastructure/repositories/AuthRepositoryFunction";
import { userRepository } from "../../infrastructure/repositories/UserRepositoryFunction";

export class AuthController {
  static async login(c: Context) {
    const body = c.get("validated");
    const user = await userRepository.validateUser(body.email, body.password);
    if (!user) {
      return sendError(c, "Invalid credentials", 401);
    }

    const token = jwtService.sign({ id: user.id, email: user.email });

    await authRepository.saveToken(c, user.id, token, c.req.header("User-Agent"));

    return sendResponse(c, { token }, { message: "Login successful" });
  }

  static async me(c: Context) {
    try {
      const user = c.get("user");
      if (!user) {
        return sendError(c, "User not found", 404);
      }

      return sendResponse(c, user, { message: "User fetched successfully" });
    } catch (error: any) {
      return sendError(c, error.message, 500);
    }
  }

  static async logout(c: Context) {
    try {
      const token = c.req.header("Authorization")?.split(" ")[1];

      if (!token) {
        return sendError(c, "No token provided", 400);
      }

      await authRepository.revokeToken(token);

      return sendResponse(c, null, { message: "Logged out successfully" });
    } catch (err: any) {
      return sendError(c, err.message, 500);
    }
  }
}
