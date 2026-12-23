<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useOrder } from "@/features/orders";
import { useReviewFormModalStore, useOrderModalStore, useReviewButton } from "@/features/orders";
import { useStartConversation } from "@/shared/api";
import { UiButton } from "@/shared/ui/button";
import type { OrderPosition, OrderProps } from "@/shared/model";

const props = defineProps<{
  order: OrderProps;
  item: OrderPosition;
}>();

const { t } = useI18n();
const reviewActions = useReviewFormModalStore();
const orderActions = useOrderModalStore();
const { hasReplace } = useOrder();
const { startConversation } = useStartConversation();
const { hasReviewed } = useReviewButton(() => props.item.productId);
</script>

<template>
  <div class="flex w-full flex-col gap-2 sm:ml-auto sm:w-fit">
    <div class="flex flex-col gap-2 sm:flex-row">
      <UiButton
          v-if="!hasReviewed"
          :name="t('orders.writeReview')"
          variant="useItemOrder"
          @click="reviewActions.openReviewModal(props.item.productId)"
      />
      <UiButton
          v-if="hasReplace(props.item.status).value"
          :name="t('orders.cancelItem')"
          variant="useItemOrder"
          @click="orderActions.openReplaceItem(props.item.orderId, props.item.id)"
      />
    </div>
    <UiButton :name="t('conversation.sendMessage')" variant="useSendMessage" @click="startConversation(props.item.productId)" />
  </div>
</template>
