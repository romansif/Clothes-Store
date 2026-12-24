<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useOrder, orderStatusVariants, useOrderModalStore } from "@/features/orders";
import { useOrderItemsData } from "@/entities/order";
import { OrderStatus } from "@/entities/order";
import { OrderItemList } from "@/features/orders";
import { UiButton } from "@/shared/ui/button";
import type { OrderProps } from "@/entities/order";

const props = defineProps<{
  order: OrderProps;
  orders: OrderProps[];
}>();

const { t } = useI18n();
const actions = useOrderModalStore();
const { orderItems } = useOrderItemsData(props.order.id);
const { orderItemsPrice, orderCommission, hasReplace } = useOrder();
</script>

<template>
  <li class="flex flex-col overflow-hidden rounded-2xl border border-gray-300">
    <div class="flex flex-col gap-4 border-b border-gray-300 bg-[#F0F0F0] p-4 sm:p-5 lg:flex-row">
      <div class="flex min-w-0 flex-col gap-2.5">
        <div class="flex flex-col gap-2.5">
          <h4 class="text-base text-[#6B6B6B] sm:text-lg">{{ t("orders.order") }}</h4>
          <div class="flex flex-wrap items-center gap-2.5">
            <span class="font-montserrat text-base font-semibold sm:text-lg">{{ props.order.id.slice(0, 8) }}</span>
            <span :class="orderStatusVariants(order.status)">
              {{ t(`orders.status.${props.order.status}`) }}
            </span>
          </div>
        </div>
        <OrderStatus :item="props.order" />
      </div>
      <div class="flex flex-wrap items-center gap-2.5 lg:ml-auto lg:flex-nowrap">
        <div class="flex items-center gap-2.5 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm sm:px-5 sm:py-2.5">
          <span class="text-[#6B6B6B]">{{ t("orders.delivery") }}</span>
          <span class="font-montserrat font-bold text-black">{{ props.order.delivery }}</span>
        </div>
        <div class="flex items-center gap-2.5 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm sm:px-5 sm:py-2.5">
          <span class="text-[#6B6B6B]">{{ t("orders.totalItems") }}</span>
          <span class="font-montserrat font-bold text-black">{{ orderItems.length }}</span>
        </div>
      </div>
    </div>
    <OrderItemList :order="props.order" />
    <div v-if="props.order.status !== 'Cancelled'" class="flex flex-col gap-4 bg-gray-100 p-4 lg:flex-row lg:items-center">
      <div class="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4 lg:flex lg:gap-0">
        <div class="flex flex-col gap-1.5 lg:gap-2.5 lg:px-5 lg:py-2.5">
          <span class="text-sm text-[#6B6B6B] sm:text-base">{{ t("orders.orderItems") }}</span>
          <span class="font-montserrat font-bold text-black">$ {{ orderItemsPrice(orderItems) }}</span>
        </div>
        <div class="flex flex-col gap-1.5 lg:gap-2.5 lg:px-5 lg:py-2.5">
          <span class="text-sm text-[#6B6B6B] sm:text-base">{{ t("orders.commission") }} 8%</span>
          <span class="font-montserrat font-bold text-black">$ {{ orderCommission(orderItems) }}</span>
        </div>
        <div class="flex flex-col gap-1.5 lg:gap-2.5 lg:px-5 lg:py-2.5">
          <span class="text-sm text-[#6B6B6B] sm:text-base">{{ t("orders.delivery") }}</span>
          <span class="font-montserrat font-bold text-black">
            {{ props.order.delivery === "express" ? `${props.order.delivery} $ 15` : "$ 0" }}
          </span>
        </div>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3 lg:ml-auto lg:gap-5">
        <div class="flex items-center gap-2.5 lg:px-5 lg:py-2.5">
          <span class="text-base text-[#6B6B6B] sm:text-lg">{{ t("orders.total") }}</span>
          <span class="font-montserrat text-lg font-bold text-black sm:text-xl">$ {{ props.order.orderTotal }}</span>
        </div>
        <UiButton
          v-if="hasReplace(props.order.status).value"
          :name="t('orders.cancelOrder')"
          @click="actions.openReplaceOrder(props.order.id)"
          tone="wine"
          class="h-fit w-fit px-15 py-5 text-start text-sm font-medium"
        />
      </div>
    </div>
  </li>
</template>
