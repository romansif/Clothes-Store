<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useAddToOrder } from "@/features/cart-item-action";
import { useOrderStore } from "@/entities/order";
import type { CartItem } from "@/entities/cart-item";

import check_square from "@/assets/icons/squares/check-square.webp";
import square from "@/assets/icons/squares/square.webp";

const props = defineProps<{
  product: CartItem;
}>();

const { t } = useI18n();
const store = useOrderStore();
const { addToOrder } = useAddToOrder();
</script>

<template>
  <button type="button" :aria-label="t('aria.selectItem')" @click="addToOrder({ product: props.product, orderItems: store.orderItems })">
    <img :src="product.checked ? check_square : square" alt="" loading="lazy" class="w-6 cursor-pointer md:w-7.5" />
  </button>
</template>
