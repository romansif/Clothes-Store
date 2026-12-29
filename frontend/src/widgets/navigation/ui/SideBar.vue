<script setup lang="ts">
import { onMounted, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { useUserData } from "@/shared/lib";
import { useNavBar, sideRouteClass, sideSelectRouteClass, useSideBarStore } from "@/widgets/navigation";
import { useUnreadCountCartStore } from "@/entities/cart-item";
import { LanguageSwitcher } from "@/shared/ui/language-switcher";

import liked from "@/assets/icons/nav/favorite.webp";
import bag from "@/assets/icons/nav/cart.webp";
import right_arrow from "@/assets/icons/arrows/arrow-right.svg";
import { ROUTES } from "@/shared/routes";

const route = useRoute();

const { t } = useI18n();
const cart = useUnreadCountCartStore();
const store = useSideBarStore();
const { user } = useUserData();
const { isNotCart, isFavorite, MAIN_LINKS } = useNavBar(route);

watch(
  () => route.name,
  () => store.closeSideBar(),
);

onMounted(cart.reset);
</script>

<template>
  <aside class="fixed inset-0 z-50">
    <div class="flex h-screen flex-col items-start overflow-y-auto bg-white px-4 py-6 font-montserrat sm:w-76.25 md:w-82.5">
      <div class="flex w-full flex-col gap-10">
        <div class="flex w-full items-start md:hidden">
          <ul class="flex flex-col gap-10 font-light">
            <li v-for="item in MAIN_LINKS" :key="item.link" :class="route.name === item.link ? sideSelectRouteClass : sideRouteClass">
              <router-link :to="{ name: item.link }">
                {{ t(item.name) }}
              </router-link>
            </li>
          </ul>
          <button type="button" :aria-label="t('aria.closeMenu')" @click="store.closeSideBar()" class="ml-auto">
            <img :src="right_arrow" alt="" loading="lazy" class="arrow w-5" :class="{ rotated: store.sideBar }" />
          </button>
        </div>
        <div class="flex w-full items-start">
          <div class="flex flex-col gap-10">
            <router-link
              v-if="user?.role === 'Buyer'"
              :to="{ name: ROUTES.favorites, params: { id: user.id } }"
              class="flex items-center gap-2"
            >
              <img :src="liked" alt="" loading="lazy" class="h-12 w-12 rounded-full transition duration-400 hover:scale-110" />
              <span :class="isFavorite ? sideSelectRouteClass : sideRouteClass">{{ t("nav.favorites") }}</span>
            </router-link>
            <router-link v-if="user?.role === 'Buyer'" :to="{ name: ROUTES.cart, params: { id: user.id } }">
              <div class="flex items-center gap-1 transition duration-400 hover:scale-110">
                <span class="rounded-3xl bg-black px-7 py-3 text-white">
                  {{ t("nav.cart") }}
                </span>
                <div class="relative">
                  <img :src="bag" alt="" loading="lazy" class="h-11.5 w-11.5 rounded-full" />
                  <div v-if="cart.unreadCount > 0 && isNotCart" class="absolute bottom-7 left-7 rounded-full bg-black px-3 py-0.5">
                    <span class="font-montserrat text-white">{{ cart.unreadCount }}</span>
                  </div>
                </div>
              </div>
            </router-link>
          </div>
          <button type="button" :aria-label="t('aria.closeMenu')" class="hidden md:ml-auto md:block" @click="store.closeSideBar()">
            <img :src="right_arrow" alt="" loading="lazy" class="arrow w-5" :class="{ rotated: store.sideBar }" />
          </button>
        </div>
      </div>
      <div class="fixed bottom-4 left-2">
        <LanguageSwitcher class="w-40" />
      </div>
    </div>
  </aside>
</template>
