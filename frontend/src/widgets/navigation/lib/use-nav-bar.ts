import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";

import { ROUTES } from "@/shared/routes";

export const useNavBar = (route: RouteLocationNormalizedLoaded) => {
  const isFavorite = computed(() => route.name === ROUTES.favorites);

  const isNotProfile = computed(() => route.name !== ROUTES.profile);
  const isNotCart = computed(() => route.name !== ROUTES.cart && route.name !== ROUTES.favorites);
  const isNotFavorite = computed(() => route.name !== ROUTES.favorites && route.name !== ROUTES.cart);

  const MAIN_LINKS = computed(() => [
    { link: ROUTES.home, name: "nav.home" },
    { link: ROUTES.seasons, name: "nav.seasonal" },
    { link: ROUTES.shop, name: "nav.shop" },
    { link: ROUTES.newCollections, name: "nav.new" },
    { link: ROUTES.conversations, name: "nav.conversation" },
  ]);

  const INFO_LINKS = [
    { link: ROUTES.about, name: "footer.about" },
    { link: ROUTES.prices, name: "footer.pricing" },
    { link: ROUTES.contacts, name: "footer.contacts" },
    { link: ROUTES.home, name: "nav.home" },
  ];

  return {
    isFavorite,
    isNotProfile,
    isNotCart,
    isNotFavorite,
    MAIN_LINKS,
    INFO_LINKS,
  };
};
