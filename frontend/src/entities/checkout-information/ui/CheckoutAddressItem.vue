<template>
  <li :class="[getSavedClass, store.isChosenAddress ? checkClass : '']">
    <div class="flex flex-col gap-5">
      <div class="flex">
        <span class="text-sm font-semibold">
          {{ t("checkout.item.address") }} <span class="font-normal">{{ props.address.address }}</span>
        </span>
      </div>
      <div class="flex gap-5">
        <span class="text-sm font-semibold">
          {{ t("checkout.item.country") }} <span class="font-normal">{{ props.address.country }}</span>
        </span>
        <span class="text-sm font-semibold">
          {{ t("checkout.item.city") }} <span class="font-normal">{{ props.address.city }}</span>
        </span>
      </div>
      <span v-if="props.address.addressName" class="text-sm font-semibold">
        {{ t("checkout.item.addressName") }} <span class="font-normal">{{ props.address.addressName }},</span>
      </span>
    </div>
  </li>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { getSavedClass, checkClass } from "@/shared/model";
import { useInformationItemStore } from "@/entities/checkout-information";
import type { UserContactInfo } from "@/shared/model";

const props = defineProps<{
  address: UserContactInfo;
}>();

const { t } = useI18n();
const store = useInformationItemStore();
</script>
