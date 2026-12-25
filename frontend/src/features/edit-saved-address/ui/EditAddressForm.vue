<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useUpdateAddress } from "@/features/edit-saved-address";
import { useSavedAddressData } from "@/shared/lib";
import { useInformationFormStore } from "@/entities/checkout-information";
import { UiButton } from "@/shared/ui/button";
import { UiInput } from "@/shared/ui/input";

const { t } = useI18n();
const store = useInformationFormStore();
const { updateAddress, isPending } = useUpdateAddress();
const { userAddress } = useSavedAddressData();
</script>

<template>
  <form
    action=""
    class="no-scrollbar mt-5 flex flex-col items-center gap-5 overflow-y-auto sm:gap-20 sm:overflow-y-hidden lg:gap-5"
    @submit.prevent="updateAddress()"
  >
    <div class="grid w-full gap-x-10 gap-y-2.5 font-medium sm:grid-cols-2 sm:gap-y-10 lg:gap-y-2.5">
      <div class="flex flex-col gap-2.5">
        <div class="flex gap-1.5 font-montserrat">
          <h2>{{ t("checkout.editAddress.addressName") }}</h2>
          <span>-</span>
          <h3>{{ userAddress?.addressName }}</h3>
        </div>
        <UiInput
          variant="editAddress"
          v-model="store.form.addressName"
          :placeholder="t('checkout.editAddress.addressNamePh')"
          :error-message="store.errors.address"
        />
      </div>
      <div class="flex flex-col gap-2.5">
        <div class="flex gap-1.5 font-montserrat">
          <h2>{{ t("checkout.address.country") }}</h2>
          <span>-</span>
          <h3>{{ userAddress?.country }}</h3>
        </div>
        <UiInput
          variant="editAddress"
          v-model="store.form.country"
          :placeholder="t('checkout.editAddress.countryPh')"
          :error-message="store.errors.country"
        />
      </div>
      <div class="flex flex-col gap-2.5">
        <div class="flex gap-1.5 font-montserrat">
          <h2>{{ t("checkout.address.state") }}</h2>
          <span>-</span>
          <h3>{{ userAddress?.stateRegion }}</h3>
        </div>
        <UiInput
          variant="editAddress"
          v-model="store.form.stateRegion"
          :placeholder="t('checkout.editAddress.statePh')"
          :error-message="store.errors.stateRegion"
        />
      </div>
      <div class="flex flex-col gap-2.5">
        <div class="flex gap-1.5 font-montserrat">
          <h2>{{ t("checkout.address.address") }}</h2>
          <span>-</span>
          <h3>{{ userAddress?.address }}</h3>
        </div>
        <UiInput
          variant="editAddress"
          v-model="store.form.address"
          :placeholder="t('checkout.editAddress.addressPh')"
          :error-message="store.errors.address"
        />
      </div>
      <div class="flex flex-col gap-2.5">
        <div class="flex gap-1.5 font-montserrat">
          <h2>{{ t("checkout.address.city") }}</h2>
          <span>-</span>
          <h3>{{ userAddress?.city }}</h3>
        </div>
        <UiInput
          variant="editAddress"
          v-model="store.form.city"
          :placeholder="t('checkout.editAddress.cityPh')"
          :error-message="store.errors.city"
        />
      </div>
      <div class="flex flex-col gap-2.5">
        <div class="flex gap-1.5 font-montserrat">
          <h2>{{ t("checkout.address.postalCode") }}</h2>
          <span>-</span>
          <h3>{{ userAddress?.postalCode }}</h3>
        </div>
        <UiInput
          variant="editAddress"
          v-model="store.form.postalCode"
          :placeholder="t('checkout.editAddress.postalCodePh')"
          :error-message="store.errors.postalCode"
        />
      </div>
    </div>
    <UiButton type="submit" :name="t('checkout.editAddress.edit')" tone="wine" :loading="isPending" class="w-56 py-4 sm:ml-auto" />
  </form>
</template>
