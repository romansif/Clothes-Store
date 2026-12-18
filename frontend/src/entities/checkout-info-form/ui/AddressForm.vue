<template>
  <label class="text-xs font-medium md:text-sm">{{ t("checkout.shippingAddress") }}</label>
  <div class="flex flex-col gap-3">
    <CheckoutInput v-model="store.form.addressName" :placeholder="t('checkout.address.namePh')" />
    <div class="flex flex-col gap-3">
      <CheckoutInput
        v-model="store.form.country"
        :placeholder="t('checkout.address.country')"
        :error-message="store.errors.country"
      />
      <CheckoutInput
        v-model="store.form.stateRegion"
        :placeholder="t('checkout.address.state')"
        :error-message="store.errors.stateRegion"
      />
      <CheckoutInput
        v-model="store.form.address"
        :placeholder="t('checkout.address.address')"
        :error-message="store.errors.address"
      />
    </div>
    <div class="flex gap-2">
      <div class="flex w-full flex-col">
        <CheckoutInput
          v-model="store.form.city"
          :placeholder="t('checkout.address.city')"
          :error-message="store.errors.city"
        />
      </div>
      <div class="flex w-full flex-col">
        <IMask
          v-model:value="store.form.postalCode"
          :placeholder="t('checkout.address.postalCode')"
          :class="[POSTAL_CODE_CLASS.default, store.errors.postalCode ? POSTAL_CODE_CLASS.default : '']"
          :mask="postalCode.mask"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { IMaskComponent as IMask } from "vue-imask";
import {
  postalCode,
  POSTAL_CODE_CLASS,
  useInformationFormStore
} from "@/entities/checkout-info-form";
import { CheckoutInput } from "@/shared/ui/checkout-input";

const { t } = useI18n();
const store = useInformationFormStore();
</script>
