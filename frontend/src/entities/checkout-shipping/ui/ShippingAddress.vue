<template>
  <div class="mt-4 flex flex-col gap-2 sm:gap-0 lg:mt-8">
    <router-link :to="{ name: 'checkout.information' }" class="ml-auto text-xs text-gray-500 sm:hidden">
      {{ t("common.change") }}
    </router-link>
    <div
      class="flex flex-col gap-1 rounded-xl border border-gray-400 bg-gray-50 px-3 py-6 font-montserrat transition duration-400 hover:bg-white"
    >
      <div class="flex justify-between">
        <span class="font-semibold">{{ t("checkout.shipTo") }}</span>
        <router-link :to="{ name: 'checkout.information' }" class="hidden text-xs text-gray-500 sm:flex">
          {{ t("common.change") }}
        </router-link>
      </div>
      <span class="text-xs text-gray-500">{{ props.userAddress?.country }}, {{ props.userAddress?.address }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import type { UserContactInfo } from "@/shared/model";

const props = defineProps<{
  userAddress: UserContactInfo | undefined;
}>();

const { t } = useI18n();
</script>
