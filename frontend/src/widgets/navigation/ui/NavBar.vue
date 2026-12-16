<template>
  <nav class="font-montserrat bg-white p-4 md:p-5 lg:p-6">
    <div class="flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
      <div class="flex items-center gap-5 justify-self-start lg:gap-10">
        <button :class="!props.user ? 'flex md:hidden' : 'flex xl:hidden'"
                @click="openSideBar()">
          <img :src="catalog" alt="" class="w-12" />
        </button>
        <router-link
          v-if="!props.user"
          :to="{ name: `signUp` }"
          class="group hidden items-center gap-2.5 transition duration-400 hover:scale-110 md:flex"
        >
          <img :src="profile" alt="" class="h-11 w-11 rounded-full bg-white object-cover" />
          <span class="font-medium text-[#722f37]">{{ t("nav.login") }}</span>
        </router-link>
        <router-link v-if="props.user?.role === 'Buyer'" :to="{ path: `/shop/my-favorite/${props.user.id}` }">
          <div class="hidden xl:flex">
            <img :src="liked" alt="" class="h-12 w-12 rounded-full transition duration-400 hover:scale-110" />
          </div>
        </router-link>
        <router-link v-if="props.user?.role === 'Buyer'" :to="{ path: `/shop/my-cart/${props.user.id}` }">
          <div class="hidden gap-1 transition duration-400 hover:scale-110 xl:flex xl:items-center">
            <span class="hidden items-center rounded-3xl bg-black px-7 py-3 text-white md:flex">
              {{ t("nav.cart") }}
            </span>
            <img :src="cart" alt="" class="h-11.5 w-11.5 rounded-full" />
          </div>
        </router-link>
      </div>
      <div class="hidden justify-self-center font-light md:flex md:gap-5 lg:gap-10">
        <router-link :to="{ name: 'home' }" :class="isHome ? selectRouteClass : routeClass">
          {{ t("nav.home") }}
        </router-link>
        <router-link
          :to="{ name: 'shop/seasons-catalog' }"
          :class="isSeasonCollections ? selectRouteClass : routeClass"
        >
          {{ t("nav.seasonal") }}
        </router-link>
        <router-link :to="{ name: 'shop' }" :class="isProducts ? selectRouteClass : routeClass">
          {{ t("nav.shop") }}
        </router-link>
        <router-link :to="{ name: 'shop/new-collections' }" :class="isNewCollections ? selectRouteClass : routeClass">
          {{ t("nav.new") }}
        </router-link>
        <router-link :to="{ name: `conversations` }" :class="isConversation ? selectRouteClass : routeClass">
          {{ t("nav.conversation") }}
        </router-link>
      </div>
      <div class="flex items-center gap-3 justify-self-end md:gap-5 lg:gap-10">
        <router-link
          v-if="props.user"
          :to="{ path: `/profile/${props.user.id}` }"
          class="group flex items-center gap-2.5 transition duration-400 hover:scale-110"
        >
          <img :src="avatar()" alt="" class="h-11 w-11 rounded-full bg-white object-cover" />
          <span v-if="props.user" class="font-medium text-[#722f37]">{{ props.user.name }}</span>
        </router-link>
        <router-link
          v-if="!props.user"
          :to="{ name: `signUp` }"
          class="group flex items-center gap-2.5 transition duration-400 hover:scale-110 md:hidden"
        >
          <img :src="profile" alt="" class="h-11 w-11 rounded-full bg-white object-cover" />
          <span class="font-medium text-[#722f37]">{{ t("nav.login") }}</span>
        </router-link>
        <div :class="!props.user ? 'hidden sm:flex' : 'hidden xl:flex'">
          <LanguageSwitcher class="w-40" />
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { userAvatar } from "@/shared/lib";
import { openSideBar, useNavBar } from "@/widgets/navigation";
import { routeClass, selectRouteClass } from "@/widgets/navigation";
import { LanguageSwitcher } from "@/shared/ui/language-switcher";
import type { User } from "@/shared/model";

import cart from "@/assets/icons/nav/cart.webp";
import liked from "@/assets/icons/nav/favorite.webp";
import profile from "@/assets/icons/profile/default-avatar.webp";
import catalog from "@/assets/icons/nav/main-catalog.svg";

const route = useRoute();

const { t } = useI18n();
const { avatar } = userAvatar();
const { isHome, isConversation, isProducts, isNewCollections, isSeasonCollections } = useNavBar(route);

const props = defineProps<{
  user: User | undefined;
}>();
</script>
