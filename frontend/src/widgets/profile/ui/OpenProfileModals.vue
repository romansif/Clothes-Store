<template>
  <template v-if="props.user.role === 'Buyer'">
    <router-link :to="{ path: `/orders/${props.user.id}` }" :aria-label="t('profile.menu.allOrders')">
      <ProfileTab :name="t('profile.menu.allOrders')" />
    </router-link>
    <router-link :to="{ path: `/active/orders/${props.user.id}` }" :aria-label="t('profile.menu.activeOrders')">
      <ProfileTab :name="t('profile.menu.activeOrders')" />
    </router-link>
    <ProfileTab :name="t('profile.menu.savedCards')" :aria-label="t('profile.menu.savedCards')" @click="store.toggleSavedPaymentCard()" />
    <ProfileTab
      :name="t('profile.menu.savedAddresses')"
      :aria-label="t('profile.menu.savedAddresses')"
      @click="store.toggleSavedAddresses()"
    />
  </template>
  <template v-else>
    <router-link :to="{ path: `/seller/products/${props.user.id}` }" :aria-label="t('profile.menu.allMyProducts')">
      <ProfileTab :name="t('profile.menu.allMyProducts')" />
    </router-link>
    <router-link :to="{ path: `/seller/orders/${props.user.id}` }" :aria-label="t('profile.menu.sellerOrders')">
      <ProfileTab :name="t('profile.menu.sellerOrders')" />
    </router-link>
    <router-link :to="{ name: 'product.create' }" :aria-label="t('profile.menu.createProductCover')">
      <ProfileTab :name="t('profile.menu.createProductCover')" />
    </router-link>
  </template>
  <ProfileTab
    :name="t('profile.menu.confidentialData')"
    :aria-label="t('profile.menu.confidentialData')"
    @click="store.toggleConfidentialityData()"
  />
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useProfileModalStore } from "@/shared/model";
import { ProfileTab } from "@/shared/ui/profile-tab";
import type { User } from "@/shared/model";

const props = defineProps<{
  user: User;
}>();

const { t } = useI18n();
const store = useProfileModalStore();
</script>
