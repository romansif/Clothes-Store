import type { ProductCardVariant } from "@/shared/ui/product-card/index";

// "Нет в наличии": по центру карточки, масштабируется, не вылезает за картинку
const STACK =
  "pointer-events-none absolute top-1/2 left-1/2 w-[140%] -translate-x-1/2 -translate-y-1/2 -rotate-50 text-center text-2xl font-semibold sm:text-5xl lg:text-6xl";
// Кнопка «избранное» всегда в правом верхнем углу картинки
const BUTTON = "absolute top-1 right-1 w-7 cursor-pointer sm:w-8";

export const PRODUCT_CARD_VARIANTS = {
  "main&favorite&Cart": {
    size: "w-full max-w-83.75 h-45 sm:h-78.5 xl:h-100",
    stack: STACK,
    button: BUTTON,
  },

  myProduct: {
    size: "w-full max-w-90 h-60 sm:h-78.5 md:h-[314px] xl:h-110",
    stack: STACK,
    button: BUTTON,
  },

  season: {
    size: "w-full max-w-83.75 h-45 sm:h-78.5 xl:h-95",
    stack: STACK,
    button: BUTTON,
  },

  week: {
    size: "w-44 sm:w-56 lg:w-full h-50 md:h-60 lg:h-85",
    stack: STACK,
    button: BUTTON,
  },

  year: {
    size: "w-44 sm:w-56 lg:w-full h-50 md:h-70 lg:h-105",
    stack: STACK,
    button: BUTTON,
  },
} satisfies Record<
  ProductCardVariant,
  {
    size: string;
    stack: string;
    button: string;
  }
>;
