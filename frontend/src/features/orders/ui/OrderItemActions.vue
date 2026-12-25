<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useOrder } from "@/features/orders";
import { useReviewFormModalStore, useOrderModalStore, useReviewButton } from "@/features/orders";
import { useStartConversation } from "@/shared/api";
import { UiButton } from "@/shared/ui/button";
import type { OrderPosition, OrderProps } from "@/entities/order";

const props = defineProps<{
  order: OrderProps;
  item: OrderPosition;
}>();

const { t } = useI18n();
const reviewActions = useReviewFormModalStore();
const orderActions = useOrderModalStore();
const { hasReplace } = useOrder();
const { startConversation, isPending } = useStartConversation();
const { hasReviewed } = useReviewButton(() => props.item.productId);
</script>

<template>
  <div class="flex w-full flex-col gap-2 sm:ml-auto sm:w-fit">
    <div class="flex flex-col gap-2 sm:flex-row">
      <UiButton
        v-if="!hasReviewed"
        :name="t('orders.writeReview')"
        @click="reviewActions.openReviewModal(props.item.productId)"
        tone="wineOutline"
        class="h-fit px-4 py-3 text-center text-sm font-medium whitespace-nowrap sm:w-auto sm:flex-1"
      />
      <UiButton
        v-if="hasReplace(props.item.status).value"
        :name="t('orders.cancelItem')"
        @click="orderActions.openReplaceItem(props.item.orderId, props.item.id)"
        tone="wineOutline"
        class="h-fit px-4 py-3 text-center text-sm font-medium whitespace-nowrap sm:w-auto sm:flex-1"
      />
    </div>
    <UiButton
      :name="t('conversation.sendMessage')"
      @click="startConversation(props.item.productId)"
      tone="wineOutline"
      :loading="isPending"
      class="h-fit px-4 py-3 text-center text-sm font-medium whitespace-nowrap"
    />
  </div>
</template>
