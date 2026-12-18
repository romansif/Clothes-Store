<template>
  <li :class="[getSavedClass, store.isChosenPayment ? checkClass : '']">
    <div class="flex flex-col gap-5">
      <div class="flex gap-5">
        <span class="text-sm font-semibold">
          {{ t("checkout.card.itemExpiry") }}
          <span class="font-montserrat font-normal">{{ props.payment.expiryDate }}</span>
        </span>
        <span class="text-sm font-semibold">
          {{ t("checkout.card.itemCvv") }}
          <span class="font-montserrat font-normal">{{ props.payment.cardCvv }}</span>
        </span>
      </div>
      <div class="flex gap-5">
        <span v-if="props.payment.cardName" class="text-sm font-semibold">
          {{ t("checkout.card.itemCardName") }}
          <span class="font-montserrat font-normal">{{ props.payment.cardName }}</span>
        </span>
        <span class="text-sm font-semibold">
          {{ t("checkout.card.itemCardName") }}
          <span class="font-normal">{{ props.payment.cardNumber }}</span>
        </span>
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { getSavedClass, checkClass } from "@/shared/model";
import { usePaymentItemStore } from "@/entities/checkout-payment-item";
import type { UserPayment } from "@/shared/model";

const props = defineProps<{
  payment: UserPayment;
}>();

const { t } = useI18n();
const store = usePaymentItemStore();
</script>
