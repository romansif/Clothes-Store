<template>
  <div class="mt-2 flex flex-col gap-4">
    <div class="flex flex-col gap-2">
      <label class="flex cursor-pointer items-start gap-3 sm:gap-4" @click="toggleAgree">
        <img
            :src="isAgreeFormError.agree ? check_square : square"
            alt=""
            class="mt-0.5 w-5 shrink-0 sm:w-6.25"
        />
        <span class="text-xs leading-5 text-[#A3A3A3]">{{ t("cart.agreeTerms") }}</span>
      </label>
      <span v-if="isAgreeFormErrorMessage.agree" class="text-xs text-red-600">
      {{ isAgreeFormErrorMessage.agree }}
    </span>
    </div>
    <UiButton class="w-full" @click="continueToOrder()" :name="t('cart.continue')" variant="addToOrder" />
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { watch } from "vue";
import { useCartOrderInfo } from "@/features/cart-item-action";
import { isAgreeFormError, isAgreeFormErrorMessage } from "@/entities/product-info";
import { UiButton } from "@/shared/ui/button";

import check_square from "@/assets/icons/squares/check-square.webp";
import square from "@/assets/icons/squares/square.webp";

const { t } = useI18n();
const { toggleAgree, continueToOrder } = useCartOrderInfo();

watch(
  () => isAgreeFormError.value.agree,
  (agreeError) => {
    if (agreeError) {
      isAgreeFormErrorMessage.value.agree = "";
    }
  },
);
</script>
