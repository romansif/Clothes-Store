<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { userAvatar } from "@/shared/lib";
import { ROUTES } from "@/shared/routes";
import { useProfileModalStore } from "@/shared/model";
import { ProfileModals } from "@/widgets/profile";
import { ProfileMenu } from "@/features/profile-menu";
import { ProfileTab } from "@/entities/profile";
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
  <div v-if="props.user" class="flex flex-col gap-3 justify-center items-center w-200 sm:gap-6">
    <div class="flex flex-col items-center gap-2 bg-white p-6 rounded-xl w-full sm:flex-row sm:items-start sm:gap-16">
      <ProfileMenu :user="user" class="ml-auto sm:hidden" />
      <button type="button" :aria-label="t('aria.changeAvatar')"
              class="group relative h-20 w-20 overflow-hidden rounded-full sm:h-30 sm:w-30" @click="store.toggleAvatar()">
        <img :src="props.user ? avatar() : profile" alt="" loading="eager"
             class="h-full w-full rounded-full bg-white object-cover transition duration-300 group-hover:scale-110" />
        <span class="absolute inset-0 flex items-center justify-center rounded-full bg-black/50 opacity-0
              transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <img :src="pencil" alt="" loading="lazy" class="h-5 w-5 sm:h-7 sm:w-7" />
        </span>
      </button>
      <div class="flex flex-col items-center gap-2 sm:items-start">
        <h1 class="text-2xl font-bold">{{ user.name }}</h1>
        <span v-if="user.surName">{{ user.surName }}</span>
        <span v-else class="text-lg font-medium text-[#6B6B6B]">{{ t('profile.surnameNotProvided') }}</span>
        <span v-if="user.role === 'Buyer'" class="bg-[#F0F0F0] text-sm p-0.5 w-30 text-center rounded-full font-medium">{{ t('common.buyer') }}</span>
        <span v-else class="bg-[#F0F0F0] text-sm p-0.5 w-30 text-center rounded-full font-medium">{{ t('common.seller') }}</span>
      </div>
      <template class="hidden ml-auto sm:flex">
        <ProfileMenu :user="user"  />
      </template>
    </div>
    <div class="flex flex-col gap-4 bg-white py-4 rounded-xl w-full">
      <template v-if="props.user.role === 'Buyer'">
        <div class="flex flex-col">
          <span class="px-6 text-sm font-semibold text-[#6B6B6B]">{{ t('profile.menu.orders') }}</span>
          <router-link :to="{ name: ROUTES.orders, params: { id: props.user.id } }"
                       :aria-label="t('profile.menu.allOrders')" class="px-6 py-4 border-b border-gray-200 transition duration-400 hover:bg-[#fafafa]">
            <ProfileTab :name="t('profile.menu.allOrders')" icon="order" />
          </router-link>
          <router-link :to="{ name: ROUTES.activeOrders, params: { id: props.user.id } }"
                       :aria-label="t('profile.menu.activeOrders')" class="px-6 py-4 transition duration-400 hover:bg-[#fafafa]">
            <ProfileTab :name="t('profile.menu.activeOrders')" icon="activeOrder" />
          </router-link>
        </div>
        <div class="flex flex-col">
          <span class="px-6 text-sm font-semibold text-[#6B6B6B]">{{ t('profile.menu.payment&address') }}</span>
          <button type="button" @click="store.toggleSavedPaymentCard()"
                  :aria-label="t('profile.menu.savedCards')" class="px-6 py-4 border-b border-gray-200 transition duration-400 hover:bg-[#fafafa]">
            <ProfileTab :name="t('profile.menu.savedCards')" icon="savedCard" />
          </button>
          <button type="button" @click="store.toggleSavedAddresses()"
                  :aria-label="t('profile.menu.savedAddresses')" class="px-6 py-4 transition duration-400 hover:bg-[#fafafa]">
            <ProfileTab :name="t('profile.menu.savedAddresses')" icon="savedAddress" />
          </button>
        </div>
      </template>
      <template v-else>
        <div class="flex flex-col">
          <span class="px-6 text-sm font-semibold text-[#6B6B6B]">{{ t('profile.menu.items') }}</span>
          <router-link :to="{ name: ROUTES.sellerProducts, params: { id: props.user.id } }"
                       :aria-label="t('profile.menu.allMyProducts')" class="px-6 py-4 transition duration-400 hover:bg-[#fafafa]">
            <ProfileTab :name="t('profile.menu.allMyProducts')" icon="sellerProduct" />
          </router-link>
        </div>
        <div class="flex flex-col">
          <span class="px-6 text-sm font-semibold text-[#6B6B6B]">{{ t('profile.menu.orders') }}</span>
          <router-link :to="{ name: ROUTES.sellerOrders, params: { id: props.user.id } }"
                       :aria-label="t('profile.menu.sellerOrders')" class="px-6 py-4 transition duration-400 hover:bg-[#fafafa]">
            <ProfileTab :name="t('profile.menu.sellerOrders')" icon="sellerOrder" />
          </router-link>
        </div>
        <div class="flex flex-col">
          <span class="px-6 text-sm font-semibold text-[#6B6B6B]">{{ t('profile.menu.create') }}</span>
          <router-link :to="{ name: ROUTES.productCreate }"
                       :aria-label="t('profile.menu.createProductCover')" class="px-6 py-4 transition duration-400 hover:bg-[#fafafa]">
            <ProfileTab :name="t('profile.menu.createProductCover')" icon="createProduct" />
          </router-link>
        </div>
      </template>
      <div class="flex flex-col">
        <span class="px-6 text-sm font-semibold text-[#6B6B6B]">{{ t('profile.menu.account') }}</span>
        <button type="button" @click="store.toggleConfidentialityData()"
                :aria-label="t('profile.menu.confidentialData')" class="px-6 py-4 transition duration-400 hover:bg-[#fafafa]">
          <ProfileTab :name="t('profile.menu.confidentialData')" icon="confidential" />
        </button>
      </div>
    </div>
  </div>
  <ProfileModals />
</template>
