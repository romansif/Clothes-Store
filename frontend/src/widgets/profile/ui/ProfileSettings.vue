<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { userAvatar } from "@/shared/lib";
import { ROUTES } from "@/shared/routes";
import { useProfileModalStore } from "@/shared/model";
import { ProfileModals } from "@/widgets/profile";
import { ProfileMenu } from "@/features/profile-menu";
import { ProfileTab } from "@/entities/profile-tab";
import type { User } from "@/shared/model";

import profile from "@/assets/icons/nav/default-avatar.webp";
import pencil from "@/assets/icons/profile/pencil.svg";

const props = defineProps<{
  user: User;
}>();

const { t } = useI18n();
const store = useProfileModalStore();
const { avatar } = userAvatar();
</script>

<template>
  <div v-if="props.user" class="flex w-full flex-col md:w-175">
    <div class="flex py-5">
      <div class="flex items-center gap-5 sm:gap-10">
        <button
          type="button"
          :aria-label="t('aria.changeAvatar')"
          class="group relative h-15 w-15 overflow-hidden rounded-full sm:h-25 sm:w-25"
          @click="store.toggleAvatar()"
        >
          <img
            :src="props.user ? avatar() : profile"
            alt=""
            loading="eager"
            class="h-full w-full rounded-full bg-white object-cover transition duration-300 group-hover:scale-110"
          />
          <span
            class="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <img :src="pencil" alt="" loading="lazy" class="h-5 w-5 sm:h-7 sm:w-7" />
          </span>
        </button>
        <div class="flex flex-col gap-4 text-lg font-semibold sm:text-xl">
          <div class="flex gap-2 font-montserrat">
            <span>{{ t("profile.name") }}</span>
            <span>
              {{ props.user.name }}
            </span>
          </div>
          <div v-if="!props.user.surName" class="flex gap-2">
            <span class="text-sm font-medium opacity-50">{{ t("profile.surnameNotProvided") }}</span>
          </div>
          <div v-else class="flex gap-2 font-montserrat">
            <span>{{ t("profile.surname") }}</span>
            <span>
              {{ props.user.surName }}
            </span>
          </div>
        </div>
      </div>
      <div class="ml-auto hidden md:flex">
        <ProfileMenu :user="props.user" />
      </div>
    </div>
    <div class="flex flex-col border-t border-gray-300 font-medium">
      <template v-if="props.user.role === 'Buyer'">
        <router-link :to="{ name: ROUTES.sellerProducts, params: { id: props.user.id } }" :aria-label="t('profile.menu.allMyProducts')">
          <ProfileTab :name="t('profile.menu.allMyProducts')" />
        </router-link>
        <router-link :to="{ name: ROUTES.sellerOrders, params: { id: props.user.id } }" :aria-label="t('profile.menu.sellerOrders')">
          <ProfileTab :name="t('profile.menu.sellerOrders')" />
        </router-link>
        <button type="button" @click="store.toggleSavedPaymentCard()" :aria-label="t('profile.menu.savedCards')">
          <ProfileTab :name="t('profile.menu.savedCards')" />
        </button>
        <button type="button" @click="store.toggleSavedAddresses()" :aria-label="t('profile.menu.savedAddresses')">
          <ProfileTab :name="t('profile.menu.savedAddresses')" />
        </button>
      </template>
      <template v-else>
        <router-link :to="{ name: ROUTES.sellerProducts, params: { id: props.user.id } }" :aria-label="t('profile.menu.allMyProducts')">
          <ProfileTab :name="t('profile.menu.allMyProducts')" />
        </router-link>
        <router-link :to="{ name: ROUTES.sellerOrders, params: { id: props.user.id } }" :aria-label="t('profile.menu.sellerOrders')">
          <ProfileTab :name="t('profile.menu.sellerOrders')" />
        </router-link>
        <router-link :to="{ name: ROUTES.productCreate }" :aria-label="t('profile.menu.createProductCover')">
          <ProfileTab :name="t('profile.menu.createProductCover')" />
        </router-link>
      </template>
      <button type="button" @click="store.toggleConfidentialityData()" :aria-label="t('profile.menu.confidentialData')">
        <ProfileTab :name="t('profile.menu.confidentialData')" />
      </button>
    </div>
  </div>
  <ProfileModals />
</template>
