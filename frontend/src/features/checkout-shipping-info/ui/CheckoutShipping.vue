<template>
  <div class="flex flex-col sm:w-130 md:w-145 lg:w-120">
    <ShippingAddress :user-address="userAddress" />
    <div class="mt-5 flex flex-col gap-5">
      <label class="text-xs font-medium md:text-sm">{{ t("checkout.shippingMethods") }}</label>
      <div class="flex gap-3">
        <form @submit.prevent="selectShipping()" class="flex w-full flex-col gap-6">
          <ShippingMethod
            v-model="store.form.delivery"
            :method="'standard'"
            :error-message="store.errors.delivery"
          />
          <ShippingMethod
            v-model="store.form.delivery"
            :method="'express'"
            :error-message="store.errors.delivery"
          />
          <div class="relative mt-5 ml-auto w-full transition duration-400 hover:scale-110 md:w-fit">
            <UiButton type="submit" :name="t('checkout.toPayment')" variant="checkOut" />
            <img :src="arrow" alt="" class="absolute top-1/2 right-5 h-13 -translate-y-1/2 md:left-74 lg:left-44" />
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { clearErrorsOnChange } from "@/shared/lib";
import { useSavedAddressData } from "@/shared/lib";
import { useSelectShipping } from "@/features/checkout-shipping-info";
import { useCheckoutSessionStore  } from "@/shared/model";
import { useShippingFormStore } from "@/entities/checkout-shipping";
import { UiButton } from "@/shared/ui/button";
import { ShippingAddress } from "@/entities/checkout-shipping";
import { ShippingMethod } from "@/shared/ui/shipping-method";

import arrow from "@/assets/icons/arrows/right-shop.svg";

const { t } = useI18n();
const store = useShippingFormStore()
const checkoutStore = useCheckoutSessionStore()
const { userAddress } = useSavedAddressData();
const { selectShipping } = useSelectShipping();

clearErrorsOnChange(store.form, store.errors);

onMounted(() => {
  store.form.delivery = checkoutStore.session.delivery;
});
</script>
