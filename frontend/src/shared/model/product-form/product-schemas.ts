import { z } from "zod";

export const createProductSchema = z.object({
    title: z.string().trim().min(1, "validation.titleRequired"),

    collections: z.object({
        name: z.string().trim().min(1, "validation.collectionNameRequired"),

        season: z.string().trim().min(1, "validation.seasonRequired"),

        condition: z.string().trim().min(1, "validation.conditionRequired"),
    }),

    category: z.string().trim().min(1, "validation.categoryRequired"),

    material: z.string().trim().min(1, "validation.materialRequired"),

    gender: z.string().trim().min(1, "validation.genderRequired"),

    sku: z.string().trim().min(1, "validation.skuRequired"),

    price: z.number().min(1, "validation.priceRequired"),

    description: z.string().trim().min(1, "validation.descriptionRequired"),
});

export const moreCreateItemsSchema = z.object({
    colors: z
        .array(
            z.object({
                hex: z.string().trim().min(1, "validation.colorHexRequired"),

                colorName: z.string().trim().min(1, "validation.colorNameRequired"),
            }),
        )
        .min(1, "validation.colorsRequired"),

    sizes: z.array(z.string().trim().min(1, "validation.sizeRequired")).min(1, "validation.sizesRequired"),

    variants: z
        .array(
            z.object({
                hex: z.string().trim().min(1, "validation.variantHexRequired"),

                colorName: z.string().trim().min(1, "validation.variantColorNameRequired"),

                size: z.string().trim().min(1, "validation.variantSizeRequired"),

                count: z
                    .number({
                        message: "validation.countNumber",
                    })
                    .min(0, "validation.countPositive"),
            }),
        )
        .min(1, "validation.variantsRequired"),
});