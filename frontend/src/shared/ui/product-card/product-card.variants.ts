import type { ProductCardVariant } from "@/shared/ui/product-card/index";

const STACK_BASE =
  "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-110 text-center whitespace-nowrap font-semibold";
const BUTTON = "absolute top-0.5 right-0.5 w-8 cursor-pointer";

export const PRODUCT_CARD_VARIANTS = {
  main: {
    root: "w-full min-w-0",
    size: "w-full h-45 sm:h-82 md:h-88 xl:h-100",
    stack: `${STACK_BASE} -rotate-50 text-2xl sm:text-4xl lg:text-5xl`,
    button: BUTTON,
  },

  favorite: {
    root: "w-full min-w-0 shrink-0",
    size: "w-full h-78 sm:h-72 xl:h-110",
    stack: `${STACK_BASE} -rotate-50 text-sm min-[400px]:text-base sm:text-3xl lg:text-4xl xl:text-5xl`,
    button: BUTTON,
  },

  cart: {
    root: "w-full min-w-0 shrink-0",
    size: "w-full h-78 sm:h-72 lg:h-100 xl:h-90 laptop:h-100",
    stack: `${STACK_BASE} -rotate-50 text-sm sm:text-2xl lg:text-3xl`,
    button: BUTTON,
  },

  myProduct: {
    root: "w-full shrink-0 sm:w-72 xl:w-90",
    size: "w-90 h-78.5 md:h-110 xl:h-110",
    stack: `${STACK_BASE} -rotate-50 text-2xl sm:text-4xl lg:text-5xl`,
    button: BUTTON,
  },

  season: {
    root: "w-50 shrink-0 sm:w-67 xl:w-75",
    size: "w-full h-60 sm:h-83 md:h-78.5 xl:h-95",
    stack: `${STACK_BASE} -rotate-50 text-2xl sm:text-4xl xl:text-5xl`,
    button: BUTTON,
  },

  week: {
    root: "w-50 shrink-0 sm:w-71 xl:w-75",
    size: "w-full h-60 sm:h-83 md:h-78.5 xl:h-95",
    stack: `${STACK_BASE} -rotate-52 text-2xl lg:text-3xl xl:text-5xl`,
    button: BUTTON,
  },

  year: {
    root: "w-50 shrink-0 sm:w-71 xl:w-96",
    size: "w-full h-60 sm:h-70 lg:h-105",
    stack: `${STACK_BASE} -rotate-50 text-2xl lg:text-4xl xl:text-6xl`,
    button: BUTTON,
  }

} satisfies Record<
  ProductCardVariant,
  {
    root: string;
    size: string;
    stack: string;
    button: string;
  }
>;

export const SKELETON_CARD_VARIANTS = {
  main: {
    root: "w-full min-w-0",
    size: "w-full h-45 sm:h-82 md:h-88 xl:h-100",
  },

  favorite: {
    root: "w-full min-w-0 shrink-0",
    size: "w-full h-78 sm:h-72 xl:h-110",
  },

  cart: {
    root: "w-full min-w-0 shrink-0",
    size: "w-full h-78 sm:h-72 lg:h-100 xl:h-90 laptop:h-100",
  },

  myProduct: {
    root: "w-full shrink-0 sm:w-72 xl:w-90",
    size: "w-90 h-78.5 md:h-110 xl:h-110",
  },

  season: {
    root: "w-50 shrink-0 sm:w-67 xl:w-75",
    size: "w-full h-60 sm:h-83 md:h-78.5 xl:h-95",
  },

  week: {
    root: "w-50 shrink-0 sm:w-71 xl:w-75",
    size: "w-full h-60 sm:h-83 md:h-78.5 xl:h-95",
  },

  year: {
    root: "w-50 shrink-0 sm:w-71 xl:w-96",
    size: "w-full h-60 sm:h-70 lg:h-105",
  }
} satisfies Record<
    ProductCardVariant,
    {
      root: string;
      size: string;
    }
>;