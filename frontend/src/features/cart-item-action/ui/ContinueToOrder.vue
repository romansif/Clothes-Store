<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { watch } from "vue";
import { useAgreeFormStore, useCartOrderInfo } from "@/features/cart-item-action";
import { UiButton } from "@/shared/ui/button";

import check_square from "@/assets/icons/squares/check-square.webp";
import square from "@/assets/icons/squares/square.webp";

const { t } = useI18n();
const store = useAgreeFormStore();
const { toggleAgree, continueToOrder } = useCartOrderInfo();

watch(
  () => store.form.agree,
  (agreeError) => {
    if (agreeError) {
      store.errors.agree = "";
    }
  },
);
</script>

<template>
  <div class="mt-2 flex flex-col gap-4">
    <div class="flex flex-col gap-2">
      <label class="flex cursor-pointer items-center gap-3 sm:gap-4" @click="toggleAgree">
        <img :src="store.form.agree ? check_square : square" alt="" loading="lazy" class="mt-0.5 w-5 shrink-0 sm:w-6.25" />
        <span class="text-xs leading-5 text-[#6B6B6B]">{{ t("cart.agreeTerms") }}</span>
      </label>
      <span v-if="store.errors.agree" class="text-xs text-red-600">
        {{ store.errors.agree }}
      </span>
    </div>
    <UiButton @click="continueToOrder()" :name="t('cart.continue')" tone="wine" class="mt-8 w-full py-4" />
  </div>
</template>
