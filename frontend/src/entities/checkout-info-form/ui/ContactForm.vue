<template>
  <div class="flex flex-col gap-2">
    <div class="flex gap-2">
      <CheckoutInput
        v-model="store.form.firstName"
        :placeholder="t('checkout.contact.firstName')"
        :error-message="store.errors.firstName"
      />
      <CheckoutInput
        v-model="store.form.lastName"
        :placeholder="t('checkout.contact.lastName')"
        :error-message="store.errors.lastName"
      />
    </div>
    <CheckoutInput
      v-model="store.form.email"
      :placeholder="t('checkout.contact.email')"
      :error-message="store.errors.email"
    />
    <UiPhoneInput
      v-model="store.form.phone"
      :select-class="INFORMATION_SELECT_PHONE_CLASS"
      :input-class="[
        INFORMATION_PHONE_CLASS.default,
        store.errors.phone ? INFORMATION_PHONE_CLASS.error : '',
      ]"
      :error-message="store.errors.phone"
    />
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import {
  INFORMATION_PHONE_CLASS,
  INFORMATION_SELECT_PHONE_CLASS, useInformationFormStore,
} from "@/entities/checkout-info-form";
import { CheckoutInput } from "@/shared/ui/checkout-input";
import { UiPhoneInput } from "@/shared/ui/phone-input";

const { t } = useI18n();
const store = useInformationFormStore();
</script>
