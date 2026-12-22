import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";

import { useCartData, useFavoriteData } from "@/shared/lib";

export const useFavoriteCartHeader = (route: RouteLocationNormalizedLoaded) => {
  const { cart } = useCartData();
  const { favorite } = useFavoriteData();

  const cartCount = computed(() => {
    return cart.value.length;
  });

  const favoritesCount = computed(() => {
    return favorite.value.length;
  });

  const isCart = computed(() => route.name === "cart");
  const isFavorite = computed(() => route.name === "favorites");

  return {
    isCart,
    isFavorite,
    favoritesCount,
    cartCount,
  };
};
