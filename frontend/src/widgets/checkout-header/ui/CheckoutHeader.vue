<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute, useRouter } from "vue-router";
import { useCheckoutHeader } from "@/widgets/checkout-header";

import right_long_arrow from "@/assets/icons/arrows/right-long-arrow.webp";
import { ROUTES } from "@/shared/routes";

const route = useRoute();
const router = useRouter();

const { t } = useI18n();
const { goBack, isInfo, isShipping, isPayment, isPaymentSuccess } = useCheckoutHeader(route, router);
</script>

<template>
  <header v-if="!isPaymentSuccess" class="flex flex-col">
    <button type="button" :aria-label="t('aria.back')" @click="goBack">
      <img :src="right_long_arrow" alt="" loading="lazy" class="rotate-180" />
    </button>
    <div class="mt-8 flex flex-col items-center lg:items-start">
      <h1 class="text-xl font-extrabold md:text-2xl lg:text-3xl xl:text-4xl">{{ t("checkout.title") }}</h1>
      <div class="mt-4 flex gap-7 text-xs font-medium md:text-sm lg:mt-8 xl:text-lg">
        <router-link :to="{ name: ROUTES.checkoutInformation }">
          <span :class="isInfo ? 'text-black' : 'text-gray-400'">{{ t("checkout.stepInformation") }}</span>
        </router-link>
        <router-link :to="{ name: ROUTES.checkoutShipping }">
          <span :class="isShipping ? 'text-black' : 'text-gray-400'">{{ t("checkout.stepShipping") }}</span>
        </router-link>
        <router-link :to="{ name: ROUTES.checkoutPayment }">
          <span :class="isPayment ? 'text-black' : 'text-gray-400'">{{ t("checkout.stepPayment") }}</span>
        </router-link>
      </div>
    </div>
  </header>
</template>
