<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { useFavoriteCartHeader } from "@/widgets/favorite-cart-header";

import liked from "@/assets/icons/nav/liked.webp";
import { ROUTES } from "@/shared/routes";

const route = useRoute();

const { t } = useI18n();
const { favoritesCount, cartCount, isCart, isFavorite } = useFavoriteCartHeader(route);
</script>

<template>
  <header class="flex w-full items-center">
    <div class="flex w-full items-center justify-between gap-4 text-sm font-semibold sm:w-auto sm:justify-start sm:gap-10 lg:gap-14">
      <router-link :to="{ name: ROUTES.cart }" class="flex items-center gap-1.5 whitespace-nowrap sm:gap-2">
        <span :class="isCart ? 'text-black' : 'text-[#6B6B6B]'">{{ t("cart.shoppingBag") }}</span>
        <span class="font-montserrat">({{ cartCount }})</span>
      </router-link>

      <router-link :to="{ name: ROUTES.favorites }" class="flex items-center gap-1.5 whitespace-nowrap sm:gap-2">
        <img :src="liked" alt="" loading="eager" class="w-6 shrink-0 sm:w-8.75" />
        <span :class="isFavorite ? 'text-black' : 'text-[#6B6B6B]'">{{ t("cart.favorites") }}</span>
        <span class="font-montserrat">({{ favoritesCount }})</span>
      </router-link>
    </div>
  </header>
</template>
