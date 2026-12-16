<template>
  <aside class="fixed inset-0 z-50">
    <div class="font-montserrat flex h-screen flex-col gap-5 items-start overflow-y-auto bg-white px-4 py-6 sm:w-76.25 md:w-82.5">
      <div class="w-full flex flex-col gap-5">
        <div class="w-full flex items-start md:hidden">
          <div class="flex flex-col gap-5 font-light">
            <router-link :to="{ name: 'home' }" :class="isHome ? sideSelectRouteClass : sideRouteClass">
              {{ t("nav.home") }}
            </router-link>
            <router-link
                :to="{ name: 'shop/seasons-catalog' }"
                :class="isSeasonCollections ? sideSelectRouteClass : sideRouteClass"
            >
              {{ t("nav.seasonal") }}
            </router-link>
            <router-link :to="{ name: 'shop' }" :class="isProducts ? sideSelectRouteClass : sideRouteClass">
              {{ t("nav.shop") }}
            </router-link>
            <router-link :to="{ name: 'shop/new-collections' }" :class="isNewCollections ? sideSelectRouteClass : sideRouteClass">
              {{ t("nav.new") }}
            </router-link>
            <router-link :to="{ name: `conversations` }" :class="isConversation ? sideSelectRouteClass : sideRouteClass">
              {{ t("nav.conversation") }}
            </router-link>
          </div>
          <button type="button" @click="closeSideBar()" class="ml-auto">
            <img :src="right_arrow" alt="" class="arrow w-5" :class="{ rotated: sideBar }" />
          </button>
        </div>
        <div class="w-full flex items-start">
          <div class="flex flex-col gap-5">
            <router-link v-if="user?.role === 'Buyer'" :to="{ path: `/shop/my-favorite/${user.id}` }"
                         class="flex items-center gap-2">
              <img :src="liked" alt="" class="h-12 w-12 rounded-full transition duration-400 hover:scale-110" />
              <span :class="isFavorite ? sideSelectRouteClass : sideRouteClass">{{ t("nav.favorites") }}</span>
            </router-link>
            <router-link v-if="user?.role === 'Buyer'" :to="{ path: `/shop/my-cart/${user.id}` }">
              <div class="flex items-center gap-1 transition duration-400 hover:scale-110">
                <span class="rounded-3xl bg-black px-7 py-3 text-white">
                  {{ t("nav.cart") }}
                </span>
                <div class="relative">
                  <img :src="cart" alt="" class="h-11.5 w-11.5 rounded-full" />
                  <div v-if="unreadCount > 0 && isNotCart" class="absolute bottom-7 left-7 rounded-full bg-black px-3 py-0.5">
                    <span class="font-montserrat text-white">{{ unreadCount }}</span>
                  </div>
                </div>
              </div>
            </router-link>
          </div>
          <button type="button" @click="closeSideBar()" class="hidden md:block md:ml-auto">
            <img :src="right_arrow" alt="" class="arrow w-5" :class="{ rotated: sideBar }" />
          </button>
        </div>
      </div>
      <div class="fixed bottom-4 left-2">
        <LanguageSwitcher class="w-40" />
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { useUserData } from "@/shared/lib";
import { closeSideBar, useNavBar, sideBar, sideRouteClass, sideSelectRouteClass } from "@/widgets/navigation";
import { cartStore } from "@/shared/model";
import { LanguageSwitcher } from "@/shared/ui/language-switcher";

import liked from "@/assets/icons/nav/favorite.webp";
import cart from "@/assets/icons/nav/cart.webp";
import right_arrow from "@/assets/icons/arrows/arrow-right.svg";

const route = useRoute();

const { t } = useI18n();
const { user } = useUserData();
const { unreadCount, reset } = cartStore();
const { isHome, isConversation, isNotCart, isFavorite, isProducts, isNewCollections, isSeasonCollections } = useNavBar(route);

onMounted(reset);
</script>
