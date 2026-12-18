<template>
  <aside
    class="w-full max-w-lg md:max-w-xl lg:sticky lg:top-6 lg:w-80 lg:max-w-none lg:shrink-0 lg:self-start xl:w-100"
  >
    <div class="flex items-center">
      <h1 class="font-medium">{{ t("checkout.yourOrder") }}</h1>
      <span class="ml-auto bg-white px-2 py-1">
        (
        <span class="font-montserrat font-medium text-blue-700">
          {{ checkoutItems.length || 0 }}
        </span>
        )
      </span>
    </div>
    <CheckoutOrderList :order-items="checkoutItems" />
    <div class="mt-5 border-b border-gray-300"></div>
    <div class="mt-3 flex flex-col gap-2 text-xs font-medium">
      <div class="flex justify-between gap-4">
        <span>{{ t("checkout.subtotal") }}</span>
        <span class="font-montserrat">$ {{ price }}</span>
      </div>
      <div class="flex items-start justify-between gap-4">
        <span class="shrink-0">{{ t("checkout.shipping") }}</span>
        <span v-if="store.session.delivery" class="font-montserrat min-w-0 text-right break-words text-gray-400">
          {{ store.session.delivery }} · $ {{ ship }}
        </span>
        <span v-else class="text-right text-gray-400">{{ t("checkout.calculatedNext") }}</span>
      </div>
    </div>
    <div class="mt-3 mb-1 border-b border-gray-300"></div>
    <span class="font-montserrat text-xs text-[#A3A3A3]">
      {{ t("checkout.commission", { price: commissionPrice }) }}
    </span>
    <div class="mt-3 flex justify-between gap-4 text-sm font-medium">
      <span>{{ t("checkout.total") }}</span>
      <span class="font-montserrat">$ {{ totalPrice }}</span>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useCheckoutItems, orderPriceInfo } from "@/shared/lib";
import { useCheckoutSessionStore } from "@/shared/model";
import { CheckoutOrderList } from "@/features/checkout-order-info";

const { t } = useI18n();
const store = useCheckoutSessionStore();
const { checkoutItems } = useCheckoutItems();
const { price, totalPrice, commissionPrice, ship } = orderPriceInfo();
</script>
