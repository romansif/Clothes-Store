<template>
  <div class="flex flex-col gap-5 pt-5 font-[Montserrat] sm:w-130 md:w-145 lg:w-120">
    <div class="flex flex-col w-full">
      <div class="flex flex-col gap-2.5 md:flex-row md:justify-between">
        <h1 class="text-sm font-medium">{{ t("checkout.contactInfo") }}</h1>
        <span @click="toggleShowContact" class="cursor-pointer text-xs text-indigo-500 hover:text-violet-600">
          {{ t("checkout.hideSavedContact") }}
        </span>
      </div>
      <CheckoutContactList />
    </div>
    <div class="flex flex-col">
      <h1 class="text-sm font-medium">{{ t("checkout.shippingAddress") }}</h1>
      <CheckoutAddressList />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { toggleInformation } from "@/features/checkout-contact-info";
import { CheckoutAddressList, CheckoutContactList } from "@/features/checkout-contact-info";

const { t } = useI18n();
const { toggleShowContact } = toggleInformation();
</script>
