import type { Information } from "@/entities/checkout-information";

export const EDITABLE_ADDRESS: (keyof Information)[] = [
  "addressName",
  "country",
  "stateRegion",
  "address",
  "city",
  "postalCode",
] satisfies readonly (keyof Information)[];
