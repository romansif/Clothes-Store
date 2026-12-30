<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { userAvatar } from "@/shared/lib";
import { useNavBar, useSideBarStore } from "@/widgets/navigation";
import { routeClass, selectRouteClass } from "@/widgets/navigation";
import { LanguageSwitcher } from "@/shared/ui/language-switcher";
import type { User } from "@/shared/model";

import cart from "@/assets/icons/nav/cart.webp";
import liked from "@/assets/icons/nav/favorite.webp";
import profile from "@/assets/icons/profile/default-avatar.webp";
import catalog from "@/assets/icons/nav/main-catalog.svg";
import { ROUTES } from "@/shared/routes";

const props = defineProps<{
  user: User | undefined;
}>();

const route = useRoute();

const { t } = useI18n();
const store = useSideBarStore();
const { avatar } = userAvatar();
const { MAIN_LINKS } = useNavBar(route);
</script>

<template>
  <nav class="font-montserrat bg-white p-4  md:p-5 lg:p-6">
    <div class="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
      <div class="flex items-center gap-5 justify-self-start lg:gap-10">
        <button
          type="button"
          :aria-label="t('aria.openMenu')"
          :class="!props.user ? 'flex md:hidden' : 'flex xl:hidden'"
          @click="store.openSideBar()"
        >
          <img :src="catalog" alt="" loading="eager" class="w-12" />
        </button>
        <router-link
          v-if="!props.user"
          :to="{ name: `auth.sign-up` }"
          class="group hidden items-center gap-2.5 transition duration-400 hover:scale-110 md:flex"
        >
          <img :src="profile" alt="" loading="eager" class="h-11 w-11 rounded-full bg-white object-cover" />
          <span class="font-medium text-[#722f37]">{{ t("nav.login") }}</span>
        </router-link>
        <router-link
          v-if="props.user?.role === 'Buyer'"
          :to="{ name: ROUTES.favorites, params: { id: props.user.id } }"
          :aria-label="t('nav.favorites')"
        >
          <div class="hidden xl:flex">
            <img :src="liked" alt="" loading="eager" class="h-12 w-12 rounded-full transition duration-400 hover:scale-110" />
          </div>
        </router-link>
        <router-link v-if="props.user?.role === 'Buyer'" :to="{ name: ROUTES.cart, params: { id: props.user.id } }">
          <div class="hidden gap-1 transition duration-400 hover:scale-110 xl:flex xl:items-center">
            <span class="hidden items-center rounded-3xl bg-black px-7 py-3 text-white md:flex">
              {{ t("nav.cart") }}
            </span>
            <img :src="cart" alt="" loading="eager" class="h-11.5 w-11.5 rounded-full" />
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
        <router-link
          v-if="props.user"
          :to="{ name: ROUTES.profile, params: { id: props.user.id } }"
          class="group flex items-center gap-2.5 transition duration-400 hover:scale-110"
        >
          <img :src="avatar()" alt="" loading="eager" class="h-11 w-11 rounded-full bg-white object-cover" />
          <span v-if="props.user" class="font-medium text-[#722f37]">{{ props.user.name }}</span>
        </router-link>
        <router-link
          v-if="!props.user"
          :to="{ name: `auth.sign-up` }"
          class="group flex items-center gap-2.5 transition duration-400 hover:scale-110 md:hidden"
        >
          <img :src="profile" alt="" loading="eager" class="h-11 w-11 rounded-full bg-white object-cover" />
          <span class="font-medium text-[#722f37]">{{ t("nav.login") }}</span>
        </router-link>
        <div :class="!props.user ? 'hidden sm:flex' : 'hidden xl:flex'">
          <LanguageSwitcher class="w-40" />
        </div>
      </div>
    </div>
  </nav>
</template>
