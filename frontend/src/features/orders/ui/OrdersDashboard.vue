<template>
  <div class="font-montserrat fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]">
    <main class="flex h-full w-full flex-col bg-white p-4 sm:p-5">
      <router-link :to="{ name: 'profile' }" class="ml-auto">
        <UiButton :name="t('common.exit')" variant="exitClose" />
      </router-link>
      <header class="mb-4 flex flex-col gap-3 border-b py-4">
        <h1 class="text-xl font-bold sm:text-2xl">{{ t("profile.modal.allOrders") }}</h1>
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span class="text-sm text-[#A3A3A3]">{{ t("profile.modal.ordersHint") }}</span>
          <div class="flex w-fit items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm">
            <span class="text-[#A3A3A3]">{{ t("orders.ordersItem") }}</span>
            <span class="font-montserrat font-bold text-black">{{ props.orders.length }}</span>
          </div>
        </div>
      </header>
      <Transition name="view" mode="out-in">
        <div class="no-scrollbar min-h-0 flex-1 overflow-y-auto">
          <Loader v-if="props.isLoading" variant="orders" />
          <ErrorState
            v-else-if="props.isError"
            variant="orders"
            :loading="props.isFetching"
            @reload="emit('refetch')"
          />
          <OrderList v-else-if="props.orders.length" :orders="props.orders" />
          <EmptyState v-else variant="orders" :loading="props.isFetching" @reload="emit('refetch')" />
        </div>
      </Transition>
      <Transition name="modal">
        <Clipboard v-if="clipboard" />
      </Transition>
      <Transition name="modal">
        <ReplacementOrder v-if="actions.replaceOrder" />
      </Transition>
      <Transition name="modal">
        <ReplacementOrderItem v-if="actions.replaceItem" />
      </Transition>
    </main>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useOrder } from "@/features/orders";
import { UiButton } from "@/shared/ui/button";
import { Clipboard } from "@/shared/ui/clipboard";
import { OrderList } from "@/features/orders";
import { EmptyState, ErrorState, Loader } from "@/shared/ui/state";
import type { OrderProps } from "@/shared/model";
import { ReplacementOrder, ReplacementOrderItem } from "@/features/orders";
import { useOrderModalStore } from "@/features/orders";

const props = defineProps<{
  orders: OrderProps[];
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
}>();

const emit = defineEmits<{
  refetch: [];
}>();

const { t } = useI18n();
const actions = useOrderModalStore();
const { clipboard } = useOrder();
</script>
