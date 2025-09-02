import { z } from "zod";

export const RegisterUserSchema = z.object({
  email: z.email({ message: "Email tidak valid" }),
  password: z.string().min(6, { message: "Password minimal 6 karakter" }),
  name: z.string().min(2, { message: "Nama minimal 2 karakter" }),
});

export type RegisterUserDTO = z.infer<typeof RegisterUserSchema>;
