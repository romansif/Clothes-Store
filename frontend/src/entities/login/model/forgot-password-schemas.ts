import { z } from "zod";

export const sendCodeSchema = z.object({
    name: z.string().trim().min(1, "Name is required"),

    emailOrPhone: z.string().trim().min(1, "Email is required"),
})

export const resetPasswordSchema = z.object({
    password: z.string().trim().min(1, "New password is required"),
})