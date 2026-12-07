import { z } from "zod";

export const updateUserNameSchema = z.object({
  name: z.string().trim().min(1, "validation.firstNameRequired"),
});

export const updateUserSurNameSchema = z.object({
  surName: z.string().trim().min(1, "validation.lastNameRequired"),
});

export const updateUserPhoneSchema = z.object({
  phone: z.string().trim().min(1, "validation.phoneRequired"),
});

export const updateUserEmailSchema = z.object({
  email: z.string().trim().min(1, "validation.emailRequired"),
});

export const updateUserPasswordSchema = z.object({
  oldPassword: z.string().trim().min(1, "validation.oldPasswordRequired"),

  newPassword: z
    .string()
    .min(8, "validation.passwordMin")
    .max(12, "validation.passwordMax")
    .regex(
      /^(?=.*[A-Za-zА-Яа-я])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-zА-Яа-я\d@$!%*#?&]+$/,
      "validation.passwordRules",
    ),
});
