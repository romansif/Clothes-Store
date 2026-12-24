<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { ORDER_STATUS_CLASS } from "@/entities/order";
import type { OrderPosition, OrderProps, SellerOrderProps } from "@/entities/order";

const props = defineProps<{
  item: OrderProps | OrderPosition | SellerOrderProps;
}>();

const { t } = useI18n();
</script>

<template>
  <div class="flex items-center font-montserrat">
    <span v-if="props.item.status === 'Convene'" :class="ORDER_STATUS_CLASS">
      {{ t("orders.timeline.created", { date: props.item.date_created_at, time: props.item.time_created_at }) }}
    </span>
    <span v-if="props.item.status === 'Congregate'" :class="ORDER_STATUS_CLASS">
      {{ t("orders.timeline.created", { date: props.item.date_congregate_at, time: props.item.time_congregate_at }) }}
    </span>
    <span v-if="props.item.status === 'Sent'" :class="ORDER_STATUS_CLASS">
      {{ t("orders.timeline.created", { date: props.item.date_sent_at, time: props.item.time_sent_at }) }}
    </span>
    <span v-if="props.item.status === 'En route'" :class="ORDER_STATUS_CLASS">
      {{ t("orders.timeline.processed", { date: props.item.date_processed_at, time: props.item.time_processed_at }) }}
    </span>
    <span v-if="props.item.status === 'Delivered'" :class="ORDER_STATUS_CLASS">
      {{ t("orders.timeline.delivered", { date: props.item.date_delivered_at, time: props.item.time_delivered_at }) }}
    </span>
    <span v-if="props.item.status === 'Cancelled'" :class="ORDER_STATUS_CLASS">
      {{ t("orders.timeline.cancelled", { date: props.item.date_cancelled_at, time: props.item.time_cancelled_at }) }}
    </span>
  </div>
</template>
