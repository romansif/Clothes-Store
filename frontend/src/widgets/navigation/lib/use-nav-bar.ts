import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";

export const useNavBar = (route: RouteLocationNormalizedLoaded) => {
  const isFavorite = computed(() => route.name === "favorites");

  const isNotProfile = computed(() => route.name !== "profile");
  const isNotCart = computed(() => route.name !== "cart" && route.name !== "favorites");
  const isNotFavorite = computed(() => route.name !== "favorites" && route.name !== "cart");

  const MAIN_LINKS = computed(() => [
    { link: "home", name: "nav.home" },
    { link: "seasons", name: "nav.seasonal" },
    { link: "shop", name: "nav.shop" },
    { link: "collections.new", name: "nav.new" },
    { link: "conversations", name: "nav.conversation" },
  ]);

  const INFO_LINKS = [
    { link: "about", name: "footer.about" },
    { link: "prices", name: "footer.pricing" },
    { link: "contacts", name: "footer.contacts" },
    { link: "home", name: "nav.home" },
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
