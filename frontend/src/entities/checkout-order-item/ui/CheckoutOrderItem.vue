<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useCheckoutOrder } from "@/entities/checkout-order-item";
import { productHelper } from "@/shared/lib";
import type { CartItem } from "@/entities/cart-item";
import { ROUTES } from "@/shared/routes";

const props = defineProps<{
  product: CartItem;
  checkoutItems: CartItem[];
}>();

const { t } = useI18n();
const { getProductId } = productHelper();
const { item, preview, linePrice } = useCheckoutOrder(props.product, props.checkoutItems);
</script>

<template>
  <li class="flex w-full gap-3 text-xs font-medium">
    <router-link
      :to="{ name: ROUTES.productDetails, params: { id: getProductId(props.product) } }"
      :aria-label="t('aria.openProduct')"
      class="shrink-0"
    >
      <img :src="preview" alt="" loading="lazy" class="w-24 cursor-pointer sm:w-28.25" />
    </router-link>
    <div class="flex min-w-0 flex-1 flex-col gap-2 pt-1">
      <div class="flex items-start justify-between gap-3">
        <div class="flex min-w-0 flex-col gap-1">
          <span class="break-after-all">{{ props.product?.title }}</span>
          <span>{{ props.product?.category }}</span>
        </div>
        <span class="shrink-0 font-montserrat">$ {{ linePrice }}</span>
      </div>

      <span class="text-gray-400">{{ item?.color?.colorName }} / {{ item?.size }}</span>
      <span class="mt-auto">
        (
        <span class="font-montserrat font-medium text-blue-700">{{ item.quantity }}</span>
        )
      </span>
    </div>
  </li>
</template>
