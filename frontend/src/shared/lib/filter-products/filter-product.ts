import { useI18n } from "vue-i18n";

import { useActiveFilterStore, useSearchProductStore } from "@/shared/model";
import type { Product } from "@/shared/model";

const FILTER_LABEL_KEYS: Record<string, string> = {
  Man: "genders.man",
  Woman: "genders.woman",
  Kids: "genders.kids",
  White: "colors.white",
  Khaki: "colors.khaki",
  Black: "colors.black",
  Mazarine: "colors.mazarine",
  Beige: "colors.beige",
  Burgundy: "colors.burgundy",
  Shirts: "categories.shirts",
  Shoes: "categories.shoes",
  Jeans: "categories.jeans",
  Jackets: "categories.jackets",
  "T-shirts": "categories.tShirts",
  "Polo shirts": "categories.poloShirts",
  "Best sellers": "categories.bestSellers",
  Availability: "stock.availability",
  Exhausted: "stock.exhausted",
};

const PRICE_RANGES: Record<string, { min?: number; max?: number }> = {
  "$ 200": { max: 200 },
  "$ 200 - 500": { min: 200, max: 500 },
  "$ 500 - 1000": { min: 500, max: 1000 },
  "$ 1000": { min: 1000 },
};

export const COLLECTIONS = ["Raw", "Mono", "Grid", "Void", "Draft", "Static", "Essence", "Silence", "Blueprint", "Chapter |"];

export const STOCK = ["Availability", "Exhausted"];

export const GENDERS = ["Man", "Woman", "Kids"];

export const COLORS = ["White", "Khaki", "Black", "Mazarine", "Beige", "Burgundy"];

export const CATEGORIES = ["Shirts", "Shoes", "Jeans", "Jackets", "T-shirts", "Polo shirts", "Best sellers"];

export const PRICE_FILTERS = Object.keys(PRICE_RANGES);

export const filterLabelKey = (name: string) => FILTER_LABEL_KEYS[name] ?? name;

export const filterProduct = () => {
  const activeFilter = useActiveFilterStore();
  const search = useSearchProductStore();

  const { t } = useI18n();

  const priceLabels: Record<string, () => string> = {
    "$ 200": () => t("prices.toPrice", { price: `200 ${t("prices.sum")}` }),

    "$ 200 - 500": () => `${t("prices.from")} 200 ${t("prices.to")} 500 ${t("prices.sum")}`,

    "$ 500 - 1000": () => `${t("prices.from")} 500 ${t("prices.to")} 1000 ${t("prices.sum")}`,

    "$ 1000": () => t("prices.over", { price: `1000 ${t("prices.sum")}` }),
  };

  const priceLabel = (name: string) => priceLabels[name]?.() ?? name;

  const isActive = (type: string, value: string) => activeFilter.activeFilter.type === type && activeFilter.activeFilter.value === value;

  const toggleFilter = (type: string, value: string) => {
    search.reset();

    activeFilter.activeFilter = { type, value };
  };

  const toggleSize = (value: string) => {
    search.reset();

    activeFilter.activeFilter = {
      type: "SIZE",
      value,
    };
  };

  const getStackCount = (products: Product[], stackName: string): number => {
    if (stackName === "Availability") {
      return products.filter((product) => product.variants.some((variant) => variant.count > 0)).length;
    }

    if (stackName === "Exhausted") {
      return products.filter((product) => product.variants.every((variant) => variant.count === 0)).length;
    }

    const range = PRICE_RANGES[stackName];

    if (!range) return 0;

    return products.filter(
      (product) => (range.min === undefined || product.price >= range.min) && (range.max === undefined || product.price <= range.max),
    ).length;
  };

  return {
    priceLabel,
    filterLabelKey,
    isActive,
    toggleFilter,
    toggleSize,
    getStackCount,

    COLLECTIONS,
    STOCK,
    GENDERS,
    COLORS,
    CATEGORIES,
    PRICE_FILTERS,
  };
};
