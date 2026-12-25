<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useCreateInformation, useConfirmInformation, SavedCheckoutInfo } from "@/features/checkout-contact-info";
import { clearErrorsOnChange } from "@/shared/lib";
import { useSavedAddressesData } from "@/shared/lib";
import { ContactForm, AddressForm, useInformationFormStore } from "@/entities/checkout-information";
import { useInformationItemStore } from "@/entities/checkout-information";
import { UiButton } from "@/shared/ui/button";

import arrow from "@/assets/icons/arrows/right-shop.svg";

const { t } = useI18n();
const { userAddresses } = useSavedAddressesData();
const { confirmInformation } = useConfirmInformation();
const { createInformation, isPending } = useCreateInformation();

const store = useInformationFormStore();
const info = useInformationItemStore();

clearErrorsOnChange(store.form, store.errors);
</script>

<template>
  <div class="flex flex-col items-center sm:w-130 md:w-145 lg:w-120 lg:items-start">
    <SavedCheckoutInfo v-if="info.isSavedAddress" />
    <form v-else class="mt-5 flex w-full flex-col gap-5" @submit.prevent="createInformation()">
      <div v-if="userAddresses.length > 0 && !info.isSavedAddress" class="flex flex-col gap-2.5 md:flex-row md:justify-between">
        <label class="text-xs font-medium md:text-sm">{{ t("checkout.contactInfo") }}</label>
        <button type="button" @click="info.toggleShowContact()" class="cursor-pointer text-xs text-indigo-600 hover:text-violet-600">
          {{ t("checkout.showSavedContact") }}
        </button>
      </div>
      <ContactForm />
      <AddressForm />
      <div class="relative mt-5 ml-auto w-full transition duration-400 hover:scale-110 md:w-fit">
        <UiButton
          v-if="!info.isSavedAddress"
          type="submit"
          :name="t('checkout.shipping')"
          :loading="isPending"
          tone="wine"
          class="px-3 py-2 text-start text-sm md:w-91.25 lg:w-61.5"
        />
        <img :src="arrow" alt="" loading="lazy" class="absolute top-1/2 right-5 h-13 -translate-y-1/2 md:left-74 lg:left-44" />
      </div>
    </form>
    <div v-if="info.isSavedAddress" class="relative mt-5 ml-auto w-full transition duration-400 hover:scale-110 md:w-fit">
      <UiButton
        :name="t('checkout.shipping')"
        tone="wine"
        class="px-3 py-2 text-start text-sm md:w-91.25 lg:w-61.5"
        @click="confirmInformation()"
      />
      <img :src="arrow" alt="" loading="lazy" class="absolute top-1/2 right-5 h-13 -translate-y-1/2 md:left-74 lg:left-44" />
    </div>
  </div>
</template>
