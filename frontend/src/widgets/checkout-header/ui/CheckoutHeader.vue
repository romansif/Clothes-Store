<template>
  <button @click="goBack">
    <img :src="right_long_arrow" alt="" class="rotate-180" />
  </button>
  <header class="mt-16 flex flex-col">
    <h1 class="text-xl font-extrabold md:text-2xl xl:text-4xl">{{ t("checkout.title") }}</h1>
    <div class="mt-8 flex gap-14 text-xs font-medium md:text-sm xl:text-lg">
      <router-link :to="{ name: 'information' }">
        <span :class="isInfo ? 'text-black' : 'text-gray-400'">{{ t("checkout.stepInformation") }}</span>
      </router-link>
      <router-link :to="{ name: 'shipping' }">
        <span :class="isShipping ? 'text-black' : 'text-gray-400'">{{ t("checkout.stepShipping") }}</span>
      </router-link>
      <router-link :to="{ name: 'payment' }">
        <span :class="isPayment ? 'text-black' : 'text-gray-400'">{{ t("checkout.stepPayment") }}</span>
      </router-link>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";
import { useCheckoutHeader } from "@/widgets/checkout-header";

import right_long_arrow from "@/assets/icons/arrows/right-long-arrow.webp";

const route = useRoute();
const router = useRouter();

const { t } = useI18n();
const { goBack, isInfo, isShipping, isPayment } = useCheckoutHeader(route, router);
</script>
