<template>
  <div class="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2">
    <div class="flex w-full flex-col gap-2">
      <label class="text-sm">{{ t("checkout.card.cardName") }}</label>
      <CheckoutInput v-model="store.form.cardName" :placeholder="'Card Name is optional'" variant="payment" />
    </div>
    <div class="flex w-full flex-col gap-2">
      <label class="text-sm">{{ t("checkout.card.cardNumber") }}</label>
      <IMask
        v-model:value="store.form.cardNumber"
        placeholder="XXXX-XXXX-XXXX-XXXX"
        :class="[cardNumberClass, store.errors.cardNumber ? paymentCardErrorClass : '']"
        :mask="cardNumberMask.mask"
      />
      <span v-if="store.errors.cardNumber" class="text-xs text-red-600">
        {{ t(store.errors.cardNumber) }}
      </span>
    </div>
  </div>
  <div class="flex w-full gap-2">
    <div class="flex w-full flex-col gap-2">
      <label class="text-sm">{{ t("checkout.card.expiry") }}</label>
      <IMask
        v-model:value="store.form.expiryDate"
        placeholder="MM / YY"
        :class="[expiryDateClass, store.errors.expiryDate ? paymentCardErrorClass : '']"
        :mask="expiryDateMask.mask"
      />
      <span v-if="store.errors.expiryDate" class="text-xs text-red-600">
        {{ t(store.errors.expiryDate) }}
      </span>
    </div>
    <div class="flex w-full flex-col gap-2">
      <label class="text-sm">{{ t("checkout.card.cvv") }}</label>
      <IMask
        v-model:value="store.form.cardCvv"
        placeholder="••••"
        :class="[cardCvvClass, store.errors.cardCvv ? paymentCardErrorClass : '']"
        :mask="cardCvvMask.mask"
      />
      <span v-if="store.errors.cardCvv" class="text-xs text-red-600">
        {{ t(store.errors.cardCvv) }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { IMaskComponent as IMask } from "vue-imask";
import {
  cardNumberMask,
  expiryDateMask,
  cardCvvMask,
  usePaymentFormStore
} from "@/entities/checkout-payment-form";
import { cardNumberClass, expiryDateClass, cardCvvClass, paymentCardErrorClass } from "@/shared/model";
import { CheckoutInput } from "@/shared/ui/checkout-input";

const { t } = useI18n();
const store = usePaymentFormStore()
</script>
