<template>
  <div class="mt-8 flex flex-col gap-5 font-[Montserrat]">
    <div class="flex flex-col">
      <div class="flex justify-between">
        <h1 class="text-sm font-medium">{{ t("checkout.paymentCards") }}</h1>
        <button type="button" class="cursor-pointer text-xs text-indigo-500 hover:text-violet-600"
                @click="store.toggleShowPayment()" >
          {{ t("checkout.hideSavedPayment") }}
        </button>
      </div>
      <CheckoutPaymentList />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { usePaymentItemStore } from "@/entities/checkout-payment";
import { CheckoutPaymentList } from "@/features/checkout-payment-dashboard";

const { t } = useI18n();
const store = usePaymentItemStore();
</script>
