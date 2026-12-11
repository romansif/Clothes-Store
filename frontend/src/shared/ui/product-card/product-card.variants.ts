import type { ProductCardVariant } from "@/shared/ui/product-card/index";

export const PRODUCT_CARD_VARIANTS = {
  "main&favorite&Cart": {
    size: "w-83.75 h-45 sm:h-78.5 xl:h-100",
    stack: "absolute top-41 -left-12 text-7xl font-semibold -rotate-50 w-110",
    button: "absolute top-0.5 left-75.5 w-8 cursor-pointer",
  },

  myProduct: {
    size: "w-90 h-78.5 md:h-[314px] xl:h-110",
    stack: "absolute top-41 -left-12 text-7xl font-semibold -rotate-50 w-110",
    button: "absolute top-0.5 left-75.5 w-8 cursor-pointer",
  },

  season: {
    size: "w-83.75 h-45 sm:h-78.5 xl:h-95",
    stack: "absolute top-35 -left-6 text-6xl font-semibold -rotate-50 w-110",
    button: "absolute top-0.5 left-75.5 w-8 cursor-pointer",
  },

  week: {
    size: "w-full h-50 sm:h-60 lg:h-85",
    stack: "absolute -top-4 -left-13.5 text-2xl font-semibold -rotate-52 w-110 sm:top-5 sm:text-3xl lg:top-29 lg:text-5xl",
    button: "absolute top-0.5 left-32.5 w-8 cursor-pointer sm:left-40.5 lg:left-61",
  },

  year: {
    size: "w-full h-50 sm:h-70 lg:h-105",
    stack: "absolute -top-4 -left-13.5 text-2xl font-semibold -rotate-50 w-110 sm:top-13.5 sm:-left-12 sm:text-4xl lg:top-48 lg:text-6xl",
    button: "absolute top-0.5 left-32.5 w-8 cursor-pointer sm:left-48.5 lg:left-77",
  },
} satisfies Record<
  ProductCardVariant,
  {
    size: string;
    stack: string;
    button: string;
  }
>;
