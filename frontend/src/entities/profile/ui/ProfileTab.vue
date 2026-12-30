<script setup lang="ts">
import arrow_right from "@/assets/icons/arrows/arrow-right.svg";

import ordersIcon from "@/assets/icons/profile/orders.svg";
import activeOrdersIcon from "@/assets/icons/profile/active-orders.svg";
import cardsIcon from "@/assets/icons/profile/cards.svg";
import addressesIcon from "@/assets/icons/profile/addresses.svg";
import productsIcon from "@/assets/icons/profile/products.svg";
import sellerOrdersIcon from "@/assets/icons/profile/seller-orders.svg";
import createIcon from "@/assets/icons/profile/create.svg";
import confidentialIcon from "@/assets/icons/profile/confidential.svg";

type TabIcon =
    | "order"
    | "activeOrder"
    | "savedCard"
    | "savedAddress"
    | "sellerProduct"
    | "sellerOrder"
    | "createProduct"
    | "confidential";

const props = defineProps<{
  name?: string;
  icon: TabIcon
}>();

const IMAGES = {
  order: ordersIcon,
  activeOrder: activeOrdersIcon,
  savedCard: cardsIcon,
  savedAddress: addressesIcon,
  sellerProduct: productsIcon,
  sellerOrder: sellerOrdersIcon,
  createProduct: createIcon,
  confidential: confidentialIcon
}
</script>

<template>
  <div class="cursor-pointer" v-bind="$attrs">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <div class="bg-[#F0F0F0] p-2 rounded-xl">
          <img :src="IMAGES[props.icon]" alt="" class="w-7">
        </div>
        <span class="font-medium break-after-all">{{ props.name }}</span>
      </div>
      <img :src="arrow_right" alt="" loading="lazy" class="w-5" />
    </div>
  </div>
</template>
