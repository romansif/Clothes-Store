import { z } from "zod";

export const sendCodeSchema = z.object({
    name: z.string().trim().min(1, "validation.nameRequired"),

    emailOrPhone: z.string().trim().min(1, "validation.emailRequired"),
})

export const resetPasswordSchema = z.object({
    password: z.string().trim().min(1, "validation.newPasswordRequired"),
})