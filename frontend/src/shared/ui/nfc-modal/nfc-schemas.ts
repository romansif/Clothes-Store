import { z } from "zod";

export const nfcSchema = z.object({
    name: z.string().trim().min(1, "Name is required"),

    email: z.string().trim().min(1, "Email is required"),

    message: z.string().trim().min(1, "Message is required"),
})