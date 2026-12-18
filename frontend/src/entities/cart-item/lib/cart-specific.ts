import { useProductStore } from "@/shared/model";

export const sizeUrl = (sizeName: string) => {
  const store = useProductStore()

  const target = store.SIZES.find((s) => s.name === sizeName);
  return target ? target.url : "bg-transparent";
};

export const sizeClass = (sizeName: string) => {
  const store = useProductStore()

  const target = store.SIZES.find((s) => s.name === sizeName);
  return target ? target.class : "bg-transparent";
};
