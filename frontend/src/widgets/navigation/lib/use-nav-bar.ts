import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";

export const useNavBar = (route: RouteLocationNormalizedLoaded) => {
  const isHome = computed(() => route.name === "home");
  const isFavorite = computed(() => route.name === "favorite");
  const isConversation = computed(() => route.name === "conversations");
  const isProducts = computed(() => route.name === "shop");
  const isNewCollections = computed(() => route.name === "shop/new-collections");
  const isSeasonCollections = computed(() => route.name === "shop/seasons-catalog");

  const isNotProfile = computed(() => route.name !== "profile");
  const isNotCart = computed(() => route.name !== "cart" && route.name !== "favorite");
  const isNotFavorite = computed(() => route.name !== "favorite" && route.name !== "cart");

  return {
    isHome,
    isConversation,
    isFavorite,
    isProducts,
    isNewCollections,
    isSeasonCollections,
    isNotProfile,
    isNotCart,
    isNotFavorite
  };
};
