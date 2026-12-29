<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useOrder, orderStatusVariants } from "@/features/orders";
import { UiButton } from "@/shared/ui/button";
import { OrderStatus } from "@/entities/order";
import { ROUTES } from "@/shared/routes";
import type { SellerOrderProps } from "@/entities/order";

import success from "@/assets/icons/checkout/payment/success.svg";

const props = defineProps<{
  sellerItem: SellerOrderProps;
  isPending: boolean;
}>();

const emit = defineEmits<{
  updateOrderStatus: [item: SellerOrderProps];
}>();

const { t } = useI18n();
const { orderPreview, orderSetStatus } = useOrder();
</script>

<template>
  <li class="flex h-fit flex-col gap-4 rounded-xl border border-[#A3A3A3] bg-white p-3 sm:gap-5">
    <div class="flex items-center justify-between gap-3">
      <div class="flex min-w-0 flex-col gap-2">
        <h4 class="text-base text-[#6B6B6B] sm:text-lg">{{ t("orders.order") }}</h4>
        <span class="font-montserrat text-base font-semibold sm:text-lg">№ {{ props.sellerItem.id.slice(0, 8) }}</span>
      </div>
      <span :class="orderStatusVariants(props.sellerItem.status)" class="shrink-0">
        {{ t(`orders.status.${props.sellerItem.status}`) }}
      </span>
    </div>
    <div class="flex gap-3 sm:gap-5">
      <img
        :src="orderPreview(sellerItem).value"
        alt=""
        loading="eager"
        class="h-36 w-28 shrink-0 rounded-2xl object-cover sm:h-44 sm:w-36 xl:h-50 xl:w-40"
      />
      <div class="flex min-w-0 flex-col gap-2 sm:gap-2.5">
        <h1 class="break-after-all text-xl sm:text-2xl">{{ sellerItem.title }}</h1>
        <span class="break-after-all text-sm text-[#6B6B6B] uppercase">{{ sellerItem.sku }}</span>
        <div class="flex flex-wrap items-center gap-2 text-sm sm:gap-2.5 sm:text-base">
          <span class="rounded-2xl border border-[#A3A3A3] px-2.5 py-1.5">{{ sellerItem.size }}</span>
          <div class="flex items-center gap-1.5 rounded-2xl border border-[#A3A3A3] px-2.5 py-1.5">
            <span>{{ sellerItem.color.colorName }}</span>
            <span
              class="inline-block h-5 w-5 shrink-0 rounded-full border border-black/15"
              :style="{ background: sellerItem.color.hex }"
            ></span>
          </div>
          <span class="rounded-2xl border border-[#A3A3A3] px-3.5 py-1.5 font-montserrat">x{{ sellerItem.quantity }}</span>
        </div>
      </div>
    </div>
    <div class="grid grid-cols-1 gap-3 text-base min-[480px]:grid-cols-2 sm:gap-5 sm:text-lg">
      <div class="flex min-w-0 gap-2.5">
        <h2 class="shrink-0 text-[#6B6B6B] uppercase">{{ t("orders.category") }}</h2>
        <h2 class="min-w-0 break-after-all">{{ sellerItem.category }}</h2>
      </div>
      <div class="flex min-w-0 gap-2.5">
        <h2 class="shrink-0 text-[#6B6B6B] uppercase">{{ t("orders.material") }}</h2>
        <h2 class="min-w-0 break-after-all">{{ sellerItem.material }}</h2>
      </div>
      <div class="flex min-w-0 gap-2.5">
        <h2 class="shrink-0 text-[#6B6B6B] uppercase">{{ t("orders.gender") }}</h2>
        <h2 class="min-w-0 break-after-all">{{ sellerItem.gender }}</h2>
      </div>
      <div class="flex min-w-0 gap-2.5">
        <h2 class="shrink-0 text-[#6B6B6B] uppercase">{{ t("orders.delivery") }}:</h2>
        <h2 class="min-w-0 break-after-all">{{ sellerItem.order.delivery }}</h2>
      </div>
    </div>
    <div class="flex justify-between gap-3 rounded-2xl bg-[#F0F0F0] px-4 py-3 font-montserrat sm:px-5">
      <div class="flex flex-col items-center gap-2 sm:gap-2.5">
        <span class="text-sm text-[#6B6B6B] sm:text-base">{{ t("orders.price") }}</span>
        <span class="text-base font-medium sm:text-lg">$ {{ sellerItem.price }}</span>
      </div>
      <div class="flex flex-col items-center gap-2 sm:gap-2.5">
        <span class="text-sm text-[#6B6B6B] sm:text-base">{{ t("orders.qty") }}</span>
        <span class="text-base font-medium sm:text-lg">{{ t("common.pcs", sellerItem.quantity) }}</span>
      </div>
      <div class="flex flex-col gap-2 sm:gap-2.5">
        <span class="text-end text-sm text-[#6B6B6B] sm:text-base">{{ t("orders.total") }}</span>
        <span class="text-xl font-semibold sm:text-2xl">$ {{ sellerItem.total_price }}</span>
      </div>
    </div>
    <div v-if="sellerItem.status !== 'Cancelled'" class="flex flex-wrap items-stretch gap-2.5">
      <div
        v-if="sellerItem.status === 'Delivered'"
        class="flex min-w-40 flex-1 items-center justify-center gap-2.5 rounded-xl border border-teal-900 bg-teal-100 px-5 py-3 font-semibold text-teal-900"
      >
        <img :src="success" alt="" loading="lazy" class="h-5 w-5 shrink-0" />
        <span>{{ t(orderSetStatus(sellerItem)) }}</span>
      </div>
      <div v-else class="flex min-w-40 flex-1">
        <UiButton
          :name="t(orderSetStatus(sellerItem))"
          @click="emit('updateOrderStatus', sellerItem)"
          tone="ink"
          :loading="isPending"
          class="rounded-xl py-2.5 text-lg font-normal"
        />
      </div>
      <router-link :to="{ name: ROUTES.sellerProducts }" :aria-label="t('orders.details')" class="flex shrink-0">
        <UiButton :name="t('orders.details')" tone="inkOutline" class="w-38 rounded-xl py-2.5 text-lg font-normal" />
      </router-link>
    </div>
    <div v-else class="flex flex-col gap-4 sm:gap-5">
      <div class="flex flex-col gap-2.5 rounded-xl border border-rose-900 bg-rose-100 px-4 py-3 font-medium sm:px-5">
        <h3 class="text-sm tracking-wide text-rose-900 uppercase">{{ t("orders.causeReplace") }}</h3>
        <span class="break-after-all text-base sm:text-lg">{{ sellerItem.cause_replace }}</span>
        <OrderStatus :item="sellerItem" />
      </div>
      <router-link :to="{ name: ROUTES.sellerProducts }" :aria-label="t('orders.details')" class="flex">
        <UiButton :name="t('orders.details')" tone="inkOutline" class="w-38 rounded-xl py-2.5 text-lg font-normal" />
      </router-link>
    </div>
  </li>
</template>
