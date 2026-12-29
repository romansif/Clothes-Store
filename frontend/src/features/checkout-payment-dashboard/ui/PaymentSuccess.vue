<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { computed } from "vue";
import { useCheckoutSessionStore } from "@/shared/model";
import { useCloseSuccess } from "@/features/checkout-payment-dashboard";
import { useUserData, useSavedAddressData, useSavedPaymentData } from "@/shared/lib";
import { ROUTES } from "@/shared/routes";
import { UiButton } from "@/shared/ui/button";

import success from "@/assets/icons/checkout/payment/success.svg";

const { t } = useI18n();
const store = useCheckoutSessionStore();
const closeSuccessFull = useCloseSuccess();
const { user } = useUserData();
const { userAddress } = useSavedAddressData();
const { userPaymentCard } = useSavedPaymentData();

const receipt = computed(() => store.session.receipt);
</script>

<template>
  <div class="mx-auto flex w-full max-w-3xl flex-col items-center gap-5 px-4 py-6 sm:gap-7 sm:py-3">
    <img :src="success" alt="" loading="lazy" class="w-20 sm:w-28" />
    <h1 class="text-center text-2xl font-semibold sm:text-4xl lg:text-5xl">
      {{ t("paymentSuccess.title") }}
    </h1>
    <p class="max-w-md text-center text-sm font-medium text-[#555] sm:text-base">
      {{ t("paymentSuccess.thanks") }}
    </p>
    <div class="flex w-full max-w-180 flex-col gap-5 border-2 bg-white p-4 sm:p-7">
      <div class="flex flex-col gap-4 border-b-2 border-[#ccc] pb-5 sm:gap-7 sm:pb-7">
        <div class="flex items-center justify-between gap-4">
          <h3 class="text-lg font-semibold sm:text-xl">{{ t("paymentSuccess.orderSummary") }}</h3>
          <span class="shrink-0 font-montserrat text-[#555]">$ {{ receipt.price }}</span>
        </div>
        <div class="flex items-start justify-between gap-4 text-sm text-[#555] sm:text-base">
          <span class="shrink-0">{{ t("paymentSuccess.date") }}</span>
          <span v-if="userPaymentCard" class="min-w-0 text-right font-montserrat">{{ userPaymentCard.created_at }}</span>
        </div>
        <div class="flex items-start justify-between gap-4 text-sm text-[#555] sm:text-base">
          <span class="shrink-0">{{ t("paymentSuccess.paymentMethod") }}</span>
          <span v-if="userPaymentCard" class="min-w-0 text-right font-montserrat">{{ userPaymentCard.paymentMethod }}</span>
        </div>
        <div class="flex items-start justify-between gap-4 text-sm text-[#555] sm:text-base">
          <span class="shrink-0">{{ t("paymentSuccess.deliveryAddress") }}</span>
          <span v-if="userAddress" class="min-w-0 text-right font-montserrat">{{ userAddress.address }}</span>
        </div>
      </div>
      <div class="flex flex-col gap-3.5">
        <div class="flex items-center justify-between gap-3.5 text-sm text-[#555]">
          <span>{{ t("paymentSuccess.commission") }}</span>
          <span class="font-montserrat">$ {{ receipt.commissionPrice }}</span>
        </div>
        <div class="flex items-center justify-between gap-4">
          <h2 class="text-lg font-semibold sm:text-xl">{{ t("paymentSuccess.totalPaid") }}</h2>
          <span class="font-montserrat text-lg font-semibold sm:text-xl">$ {{ receipt.totalPrice }}</span>
        </div>
      </div>
    </div>
    <div @click.stop class="mt-2 flex w-full flex-col gap-3 sm:mt-7 sm:flex-row sm:justify-center sm:gap-6">
      <router-link
        :to="{ name: ROUTES.profile, params: { id: user?.id } }"
        :aria-label="t('aria.close')"
        class="block sm:w-auto"
        @click="closeSuccessFull()"
      >
        <UiButton :name="t('paymentSuccess.viewOrders')" tone="wine" class="py-3 font-medium sm:w-87" />
      </router-link>
      <router-link :to="{ name: ROUTES.shop }" class="block sm:w-auto" :aria-label="t('aria.close')" @click="closeSuccessFull()">
        <UiButton :name="t('paymentSuccess.continueShopping')" tone="wineOutline" class="py-3 font-medium sm:w-87" />
      </router-link>
    </div>
  </div>
</template>
