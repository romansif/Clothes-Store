import type { LoaderVariant, StateVariant } from "@/shared/ui/state";

export const stateSectionClass = "flex justify-center item-center w-full";

export const stateBoxClass = `flex flex-col items-center text-center gap-8 p-8 
    font-montserrat bg-white border w-full sm:py-12`;

export const stateBoxVariantClass: Record<StateVariant, string> = {
  product: "",
  user: `${stateBoxClass} mt-50`,
  "season-list": `${stateBoxClass} mt-10`,
  "week-list": `${stateBoxClass} mt-15`,
  "year-list": `${stateBoxClass} mt-20`,
  products: `${stateBoxClass} mt-10`,
  "seller-products": `${stateBoxClass} mt-35`,
  cart: `${stateBoxClass} mt-15`,
  favorite: `${stateBoxClass} mt-15`,
  reviews: `${stateBoxClass} mb-10`,
  orders: `${stateBoxClass} mt-30`,
  addresses: `${stateBoxClass} mt-10`,
  payments: `${stateBoxClass} mt-10`,
  "seller-orders": `${stateBoxClass} my-35`,
};

export const stateBoxMessageClass = "flex flex-col items-center gap-6";

export const stateTitleClass = "font-semibold text-lg sm:text-xl";

export const stateTextClass = "font-medium";

export const buttonBoxClass = "flex flex-col items-center gap-6 sm:flex-row";

export const stateRouteClass: Record<StateVariant, string> = {
  product: "",
  user: `hidden`,
  "season-list": `${buttonBoxClass}`,
  "week-list": `${buttonBoxClass}`,
  "year-list": `${buttonBoxClass}`,
  products: "hidden",
  "seller-products": `${buttonBoxClass}`,
  cart: `${buttonBoxClass}`,
  favorite: `${buttonBoxClass}`,
  reviews: "hidden",
  orders: `${buttonBoxClass}`,
  addresses: "hidden",
  payments: "hidden",
  "seller-orders": "hidden",
};

export const loaderSectionClass = "flex justify-center item-center w-full";

export const loaderItemsClass = "flex flex-col items-center text-center gap-8";

export const loaderBoxVariantClass: Record<LoaderVariant, string> = {
  product: `my-55`,
  user: ``,
  reviews: `my-55`,
  orders: `mt-65`,
  addresses: `my-33`,
  payments: `my-33`,
  "seller-orders": `my-65`,
};
