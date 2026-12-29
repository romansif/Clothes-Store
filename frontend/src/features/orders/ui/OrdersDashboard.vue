<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { UiButton } from "@/shared/ui/button";
import { Clipboard, OrderSkeleton } from "@/entities/order";
import { DeleteOrderMenu, OrderList, useOrderPages } from "@/features/orders";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { type OrderProps, useOrderStore } from "@/entities/order";
import { ReplacementOrder, ReplacementOrderItem } from "@/features/orders";
import { useOrderModalStore } from "@/features/orders";
import { BaseModal } from "@/shared/ui/base-modal";
import { ROUTES } from "@/shared/routes";
import { DeleteModal, useBaseDeleteStore } from "@/shared/ui/base-delete";

const props = defineProps<{
  orders: OrderProps[];
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
}>();

const emit = defineEmits<{
  refetch: [];
}>();

const route = useRoute();

const { t } = useI18n();
const baseDelete = useBaseDeleteStore();
const store = useOrderStore();
const actions = useOrderModalStore();
const { isOrders, isActiveOrders, haveReplacedOrDelivered } = useOrderPages(route, props.orders);
</script>

<template>
  <BaseModal panel-class="flex h-full w-full flex-col bg-white p-4 sm:p-5">
    <router-link :to="{ name: ROUTES.profile }" :aria-label="t('aria.close')" class="ml-auto">
      <UiButton :name="t('common.exit')" tone="gold" class="ml-auto h-fit w-fit px-10 py-2 text-start text-xs font-medium" />
    </router-link>
    <header class="mb-4 flex flex-col gap-3 border-b py-4">
      <h1 v-if="isOrders" class="text-xl font-bold sm:text-2xl">{{ t("profile.modal.allOrders") }}</h1>
      <h1 v-if="isActiveOrders" class="text-xl font-bold sm:text-2xl">{{ t("profile.modal.activeOrders") }}</h1>
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span class="text-sm text-[#6B6B6B]">{{ t("profile.modal.ordersHint") }}</span>
        <div class="flex items-center gap-2.5">
          <div class="flex w-fit items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm">
            <span class="text-[#6B6B6B]">{{ t("orders.ordersItem") }}</span>
            <span class="font-montserrat font-bold text-black">{{ props.orders.length }}</span>
          </div>
          <DeleteOrderMenu v-if="isOrders && haveReplacedOrDelivered" class="ml-auto w-fit" />
        </div>
      </div>
    </header>
    <Transition name="view" mode="out-in">
      <div class="no-scrollbar min-h-0 flex-1 overflow-y-auto">
        <ul v-if="props.isLoading" class="flex flex-col gap-4 pb-4 sm:gap-6">
          <OrderSkeleton />
        </ul>
        <ErrorState v-else-if="props.isError" variant="orders" :loading="props.isFetching" @reload="emit('refetch')" />
        <OrderList v-else-if="props.orders.length" :orders="props.orders" />
        <EmptyState v-else variant="orders" :loading="props.isFetching" @reload="emit('refetch')" />
      </div>
    </Transition>
    <Transition name="modal">
      <Clipboard v-if="store.clipboard" />
    </Transition>
    <Transition name="modal">
      <ReplacementOrder v-if="actions.replaceOrder" />
    </Transition>
    <Transition name="modal">
      <ReplacementOrderItem v-if="actions.replaceItem" />
    </Transition>
    <Transition name="modal">
      <DeleteModal v-if="baseDelete.state.open" />
    </Transition>
  </BaseModal>
</template>
