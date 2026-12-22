<template>
  <TransitionGroup name="list" tag="ul" class="no-scrollbar flex h-50 flex-col overflow-y-auto pb-4">
    <CheckoutInfoItem
      v-for="address in userAddresses"
      :key="address.id"
      :address="address"
      @click="useSavedContactInfo(address)"
    />
  </TransitionGroup>
</template>

<script setup lang="ts">
import { useSavedInfo } from "@/features/checkout-contact-info";
import { useSavedAddressesData } from "@/shared/lib";
import { CheckoutInfoItem } from "@/entities/checkout-information";

const { useSavedContactInfo } = useSavedInfo();
const { userAddresses } = useSavedAddressesData();
</script>
