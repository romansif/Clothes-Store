<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { IMaskComponent as IMask } from "vue-imask";
import { useSavedPaymentData } from "@/shared/lib";
import { useUpdateCard } from "@/features/edit-saved-card";
import { usePaymentFormStore } from "@/entities/checkout-payment";
import { UiButton } from "@/shared/ui/button";
import { UiInput } from "@/shared/ui/input";
import { cardNumberClass, expiryDateClass, paymentCardErrorClass } from "@/shared/model";
import { cardNumberMask, expiryDateMask } from "@/entities/checkout-payment";

const { t } = useI18n();
const store = usePaymentFormStore();
const { updateCard, isPending } = useUpdateCard();
const { userPaymentCard } = useSavedPaymentData();
</script>

<template>
  <form action="" class="mt-5 flex w-full flex-col items-center gap-20 font-medium lg:gap-5" @submit.prevent="updateCard()">
    <div class="flex w-full flex-col gap-10 lg:gap-y-5">
      <div class="flex flex-col gap-2.5">
        <div class="flex gap-1.5 font-montserrat">
          <h2>{{ t("checkout.editCard.cardName") }}</h2>
          <span>-</span>
          <h3>{{ userPaymentCard?.cardName }}</h3>
        </div>
        <UiInput variant="editCard" v-model="store.form.cardName" :placeholder="t('checkout.editCard.cardNamePh')" />
      </div>
      <div class="flex flex-col gap-2.5">
        <div class="flex gap-1.5 font-montserrat">
          <h2>{{ t("checkout.card.cardNumber") }}</h2>
          <span>-</span>
          <h3>{{ userPaymentCard?.cardNumber }}</h3>
        </div>
        <IMask
          v-model:value="store.form.cardNumber"
          :placeholder="t('checkout.editCard.cardNumberPh')"
          :class="[cardNumberClass, store.errors.cardNumber ? paymentCardErrorClass : '']"
          :mask="cardNumberMask.mask"
        />
      </div>
      <div class="flex flex-col gap-2.5">
        <div class="flex gap-1.5 font-montserrat">
          <h2>{{ t("checkout.card.expiry") }}</h2>
          <span>-</span>
          <h3>{{ userPaymentCard?.expiryDate }}</h3>
        </div>
        <IMask
          v-model:value="store.form.expiryDate"
          :placeholder="t('checkout.editCard.expiryPh')"
          :class="[expiryDateClass, store.errors.expiryDate ? paymentCardErrorClass : '']"
          :mask="expiryDateMask.mask"
        />
      </div>
    </div>
    <UiButton type="submit" :name="t('checkout.editAddress.edit')" tone="wine" :loading="isPending" class="w-56 py-4 sm:ml-auto" />
  </form>
</template>
