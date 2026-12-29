import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";

import { useCartData } from "@/entities/cart-item";
import { useFavoriteData } from "@/entities/favorite-item";
import { ROUTES } from "@/shared/routes";

export const useFavoriteCartHeader = (route: RouteLocationNormalizedLoaded) => {
  const { cart } = useCartData();
  const { favorite } = useFavoriteData();

  const cartCount = computed(() => {
    return cart.value.length;
  });

  const favoritesCount = computed(() => {
    return favorite.value.length;
  });

  const isCart = computed(() => route.name === ROUTES.cart);
  const isFavorite = computed(() => route.name === ROUTES.favorites);

  return {
    isCart,
    isFavorite,
    favoritesCount,
    cartCount,
  };
};
