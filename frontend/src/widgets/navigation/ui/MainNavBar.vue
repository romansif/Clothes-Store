<script setup lang="ts">
import { onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { userAvatar } from "@/shared/lib";
import { useUserData } from "@/shared/lib";
import { useNavBar, useSideBarStore } from "@/widgets/navigation";
import { useUnreadCountCartStore } from "@/entities/cart-item";
import { routeClass, selectRouteClass } from "@/widgets/navigation";
import { LanguageSwitcher } from "@/shared/ui/language-switcher";
import { ProfileMenu } from "@/features/profile-menu";

import bag from "@/assets/icons/nav/cart.webp";
import liked from "@/assets/icons/nav/favorite.webp";
import catalog from "@/assets/icons/nav/main-catalog.svg";
import profile from "@/assets/icons/profile/default-avatar.webp";
import { ROUTES } from "@/shared/routes";

const route = useRoute();

const { t } = useI18n();
const cart = useUnreadCountCartStore();
const store = useSideBarStore();
const { user } = useUserData();
const { avatar } = userAvatar();
const { isNotCart, isNotFavorite, isNotProfile, MAIN_LINKS } = useNavBar(route);

onMounted(cart.reset);
</script>

<template>
  <nav class="bg-white p-4 font-montserrat md:p-5 lg:p-6">
    <div class="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
      <div class="flex items-center gap-5 justify-self-start lg:gap-10">
        <button
          type="button"
          :aria-label="t('aria.openMenu')"
          :class="!user ? 'flex md:hidden' : 'flex xl:hidden'"
          @click="store.openSideBar"
        >
          <img :src="catalog" alt="" loading="eager" class="w-12" />
        </button>
        <router-link
          v-if="isNotProfile && !user"
          :to="{ name: `auth.sign-up` }"
          class="group hidden items-center gap-2.5 transition duration-400 hover:scale-110 md:flex"
        >
          <img :src="profile" alt="" loading="eager" class="h-11 w-11 rounded-full bg-white object-cover" />
          <span class="font-medium text-[#722f37]">{{ t("nav.login") }}</span>
        </router-link>
        <router-link
          v-if="user?.role === 'Buyer' && isNotFavorite"
          :to="{ name: ROUTES.favorites, params: { id: user.id } }"
          :aria-label="t('nav.favorites')"
        >
          <div class="hidden xl:flex">
            <img :src="liked" alt="" loading="eager" class="h-12 w-12 rounded-full transition duration-400 hover:scale-110" />
          </div>
        </router-link>
        <router-link v-if="user?.role === 'Buyer' && isNotCart" :to="{ name: ROUTES.cart, params: { id: user.id } }">
          <div class="hidden gap-1 transition duration-400 hover:scale-110 xl:flex xl:items-center">
            <span class="hidden items-center rounded-3xl bg-black px-7 py-3 text-white md:flex">
              {{ t("nav.cart") }}
            </span>
            <div class="relative">
              <img :src="bag" alt="" loading="eager" class="h-11.5 w-11.5 rounded-full" />
              <div v-if="cart.unreadCount > 0 && isNotCart" class="absolute bottom-7 left-7 rounded-full bg-black px-3 py-0.5">
                <span class="font-montserrat text-white">{{ cart.unreadCount }}</span>
              </div>
            </div>
          </div>
        </router-link>
      </div>
      <ul class="hidden justify-self-center font-light md:flex md:gap-5 lg:gap-10">
        <li v-for="item in MAIN_LINKS" :key="item.link" :class="route.name === item.link ? selectRouteClass : routeClass">
          <router-link :to="{ name: item.link }">
            {{ t(item.name) }}
          </router-link>
        </li>
      </ul>
      <div class="flex items-center gap-3 justify-self-end md:gap-5 lg:gap-10">
        <div class="md:hidden">
          <ProfileMenu v-if="!isNotProfile && user" :user="user" />
        </div>
        <router-link
          v-if="isNotProfile && user"
          :to="{ name: ROUTES.profile, params: { id: user.id } }"
          class="group flex items-center gap-2.5 transition duration-400 hover:scale-110"
        >
          <img :src="avatar()" alt="" loading="eager" class="h-11 w-11 rounded-full bg-white object-cover" />
          <span v-if="user" class="font-medium text-[#722f37]">{{ user.name }}</span>
        </router-link>
        <router-link
          v-else-if="isNotProfile"
          :to="{ name: `auth.sign-up` }"
          class="group flex items-center gap-2.5 transition duration-400 hover:scale-110 md:hidden"
        >
          <img :src="profile" alt="" loading="eager" class="h-11 w-11 rounded-full bg-white object-cover" />
          <span class="font-medium text-[#722f37]">{{ t("nav.login") }}</span>
        </router-link>
        <div :class="!user ? 'hidden sm:flex' : 'hidden xl:flex'">
          <LanguageSwitcher class="w-40" />
        </div>
      </div>
    </div>
  </nav>
</template>
