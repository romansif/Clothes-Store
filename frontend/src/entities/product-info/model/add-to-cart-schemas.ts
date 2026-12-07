import { z } from "zod";

export const addToCartSchema = z.object({
  colors: z.object({
    hex: z.string().trim().min(1, "validation.colorRequired"),

    colorName: z.string().trim().min(1, "validation.colorRequired"),
  }),

  sizes: z.string().trim().min(1, "validation.sizeRequired"),
});
