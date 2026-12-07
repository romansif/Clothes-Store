import { z } from "zod";

export const reviewFormSchema = z.object({
  rating: z.number().min(1, "validation.ratingRequired")
      .max(5, "validation.ratingMax"),

  comment: z.string().trim().min(1, "validation.commentRequired"),
});
