import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";

export const useNavBar = (route: RouteLocationNormalizedLoaded) => {
  const isFavorite = computed(() => route.name === "favorite");

  const isNotProfile = computed(() => route.name !== "profile");
  const isNotCart = computed(() => route.name !== "cart" && route.name !== "favorite");
  const isNotFavorite = computed(() => route.name !== "favorite" && route.name !== "cart");

  return {
    isFavorite,
    isNotProfile,
    isNotCart,
    isNotFavorite,
  };
};

export const MAIN_LINKS = computed(() => [
  { link: "home", name: "nav.home" },
  { link: "shop/seasons-catalog", name: "nav.seasonal" },
  { link: "shop", name: "nav.shop" },
  { link: "shop/new-collections", name: "nav.new" },
  { link: "conversations", name: "nav.conversation" },
]);

export const INFO_LINKS = [
  { link: "about", name: "footer.about" },
  { link: "prices", name: "footer.pricing" },
  { link: "contacts", name: "footer.contacts" },
  { link: "home", name: "nav.home" },
];
