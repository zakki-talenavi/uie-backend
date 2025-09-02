import { Context } from "hono";
import { RegisterUser } from "../../application/usecases/RegisterUser";
import { userRepository } from "../../infrastructure/repositories/UserRepositoryFunction";
import { logger } from "../../../../shared/logger";

export class UserController {
  static async register(c: Context) {
    try {
      const parsed = c.get("validated");
      const useCase = new RegisterUser(userRepository);
      const user = await useCase.execute(parsed);

      return c.json({ success: true, user });
    } catch (err: any) {
      logger.error(err.message);

      if (err.name === "ZodError") {
        return c.json({ success: false, errors: err.errors }, 400);
      }

      return c.json({ success: false, message: err.message }, 500);
    }
  }
}
