<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useCartOrderInfo } from "@/features/cart-item-action";
import { useBaseDeleteStore } from "@/shared/ui/base-delete";
import { ContinueToOrder } from "@/features/cart-item-action";
import { DeleteModal } from "@/shared/ui/base-delete";

const { t } = useI18n();
const baseDelete = useBaseDeleteStore();
const { price, commissionPrice, totalPrice } = useCartOrderInfo();
</script>

<template>
  <div class="flex w-full flex-col gap-4 font-medium lg:w-100 lg:shrink-0">
    <div class="flex flex-col gap-2 sm:pb-3">
      <span class="text-lg xl:text-xl">{{ t("cart.orderSummary") }}</span>
      <div class="mt-2 flex flex-col gap-1 sm:gap-2 xl:mt-4">
        <div class="flex justify-between gap-4 text-sm xl:text-lg">
          <span>{{ t("cart.subtotal") }}</span>
          <span class="font-montserrat whitespace-nowrap">$ {{ price }}</span>
        </div>
        <div class="flex justify-between gap-4 text-sm xl:text-lg">
          <span>{{ t("cart.shipping") }}</span>
          <span class="font-montserrat whitespace-nowrap">$ {{ price }}</span>
        </div>
      </div>
    </div>
    <div class="border-b"></div>
    <div class="flex items-end justify-between gap-4 text-lg xl:text-xl">
      <div class="flex min-w-0 flex-col">
        <span class="font-montserrat text-xs text-[#6B6B6B]">
          {{ t("cart.commission", { price: commissionPrice }) }}
        </span>
        <div class="mt-3 flex flex-wrap items-baseline gap-x-2">
          <h1 class="font-medium">{{ t("cart.total") }}</h1>
          <span class="text-sm text-[#6B6B6B] xl:text-lg">{{ t("cart.taxIncl") }}</span>
        </div>
      </div>
      <span class="shrink-0 font-montserrat whitespace-nowrap">$ {{ totalPrice }}</span>
    </div>
    <ContinueToOrder />
  </div>
  <Transition name="modal">
    <DeleteModal v-if="baseDelete.state.open" />
  </Transition>
</template>
