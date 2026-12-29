import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().min(1, "validation.emailRequired"),

  password: z.string().trim().min(1, "validation.passwordRequired"),

  role: z.enum(["Buyer", "Seller"], {
    message: "validation.roleRequired",
  }),
});
