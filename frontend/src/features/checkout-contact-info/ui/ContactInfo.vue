<template>
  <div class="flex flex-col items-center sm:w-130 md:w-145 lg:w-120 lg:items-start">
    <SavedCheckoutInfo v-if="isSavedAddress" />
    <form v-else class="mt-5 flex w-full flex-col gap-5" @submit.prevent="createInformation()">
      <div
        v-if="userAddresses.length > 0 && !isSavedAddress"
        class="flex flex-col gap-2.5 md:flex-row md:justify-between"
      >
        <label class="text-xs font-medium md:text-sm">{{ t("checkout.contactInfo") }}</label>
        <span @click="toggleShowContact" class="cursor-pointer text-xs text-indigo-600 hover:text-violet-600">
          {{ t("checkout.showSavedContact") }}
        </span>
      </div>
      <ContactForm />
      <AddressForm />
      <div class="relative mt-5 ml-auto w-full transition duration-400 hover:scale-110 md:w-fit">
        <UiButton v-if="!isSavedAddress" type="submit" :name="t('checkout.shipping')" variant="checkOut" />
        <img :src="arrow" alt="" class="absolute top-1/2 right-5 h-13 -translate-y-1/2 md:left-74 lg:left-44" />
      </div>
    </form>
    <div v-if="isSavedAddress" class="relative mt-5 ml-auto w-full transition duration-400 hover:scale-110 md:w-fit">
      <UiButton :name="t('checkout.shipping')" variant="checkOut" @click="confirmInformation()" />
      <img :src="arrow" alt="" class="absolute top-1/2 right-5 h-13 -translate-y-1/2 md:left-74 lg:left-44" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import {
  useCreateInformation,
  useConfirmInformation,
  toggleInformation,
  SavedCheckoutInfo,
} from "@/features/checkout-contact-info";
import { refClearErrorsOnChange } from "@/shared/lib";
import { useSavedAddressesData } from "@/shared/lib";
import { informationForm, informationFormErrorMessages, ContactForm, AddressForm } from "@/entities/checkout-info-form";
import { isSavedAddress } from "@/entities/checkout-info-item";
import { UiButton } from "@/shared/ui/button";

import arrow from "@/assets/icons/arrows/right-shop.svg";

const { t } = useI18n();
const { userAddresses } = useSavedAddressesData();
const { toggleShowContact } = toggleInformation();
const { confirmInformation } = useConfirmInformation();
const { createInformation } = useCreateInformation();

refClearErrorsOnChange(informationForm, informationFormErrorMessages);
</script>
