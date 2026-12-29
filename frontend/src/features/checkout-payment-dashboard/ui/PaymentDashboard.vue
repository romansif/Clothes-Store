<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { havePayments, useSavedPaymentData, useSavedPaymentsData } from "@/shared/lib";
import { OtpPaymentModal, usePlaceOrder } from "@/features/checkout-payment-dashboard";
import { clearErrorsOnChange } from "@/shared/lib";
import { usePaymentItemStore } from "@/entities/checkout-payment";
import { usePaymentFormStore } from "@/entities/checkout-payment";
import { UiButton } from "@/shared/ui/button";
import { PaymentMethodsForm } from "@/entities/checkout-payment";
import { SavedCheckoutPayment } from "@/features/checkout-payment-dashboard";
import { Loading } from "@/shared/ui/state";

import arrow from "@/assets/icons/arrows/right-shop.svg";

const { t } = useI18n();
const store = usePaymentFormStore();
const payment = usePaymentItemStore();
const { resendOtp, placeOrder, confirmOtp, otp, isPending, isConfirming } = usePlaceOrder();
const { userPaymentCard } = useSavedPaymentData();
const { userPaymentCards } = useSavedPaymentsData();

clearErrorsOnChange(store.form, store.errors);
</script>

<template>
  <Loading v-if="isPending" />
  <div class="flex w-full flex-col sm:w-130 md:w-145 lg:w-120 lg:items-start">
    <SavedCheckoutPayment v-if="payment.isSavedPayment" />
    <div v-else class="mt-5 flex w-full flex-col gap-5">
      <div class="flex flex-col gap-2.5 md:flex-row md:justify-between">
        <label class="text-xs font-medium md:text-sm">{{ t("checkout.paymentMethods") }}</label>
        <button
          type="button"
          v-if="havePayments(userPaymentCards)"
          class="cursor-pointer text-xs text-indigo-600 hover:text-violet-600"
          @click="payment.toggleShowPayment()"
        >
          {{ t("checkout.showSavedPayment") }}
        </button>
      </div>
      <div class="flex gap-3">
        <form @submit.prevent="placeOrder({ useSaved: false })" action="" class="flex w-full flex-col gap-4 font-montserrat">
          <PaymentMethodsForm
            :user-payment="userPaymentCard"
            :is-debit-card="payment.isDebitCard"
            @open-card-form="payment.openCardForm"
            @close-card-form="payment.closeCardForm"
          />
          <div class="relative mt-5 w-full transition duration-400 hover:scale-110 sm:ml-auto md:w-fit">
            <UiButton
              v-if="!payment.isSavedPayment"
              type="submit"
              :name="t('checkout.pay')"
              tone="wine"
              class="px-3 py-2 text-start text-sm md:w-91.25 lg:w-61.5"
            />
            <img :src="arrow" alt="" loading="lazy" class="absolute top-1/2 right-5 h-13 -translate-y-1/2 md:left-74 lg:left-44" />
          </div>
        </form>
      </div>
    </div>
    <div v-if="payment.isSavedPayment" class="relative mt-5 w-full transition duration-400 hover:scale-110 sm:ml-auto md:w-fit">
      <UiButton
        :name="t('checkout.pay')"
        tone="wine"
        class="px-3 py-2 text-start text-sm md:w-91.25 lg:w-61.5"
        @click="placeOrder({ useSaved: false })"
      />
      <img :src="arrow" alt="" loading="lazy" class="absolute top-1/2 right-5 h-13 -translate-y-1/2 md:left-74 lg:left-44" />
    </div>
  </div>
  <Transition name="modal" mode="out-in">
    <OtpPaymentModal
      v-if="otp"
      :sent-to="otp.sentTo"
      :isPending="isConfirming"
      :resend-at="otp.resend_at"
      @resend="resendOtp"
      @confirm="confirmOtp"
      @close="otp = null"
    />
  </Transition>
</template>
