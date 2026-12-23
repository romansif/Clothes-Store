<template>
  <BaseModal
    v-if="product"
    panel-class="no-scrollbar flex h-full w-full flex-col gap-5 overflow-y-auto bg-[#111111] p-5 md:h-fit md:w-fit md:rounded-xl"
    @close="store.closeStackInfo()"
  >
    <div class="flex items-start justify-between">
      <div class="flex flex-col gap-5">
        <div class="flex flex-col gap-2.5">
          <h3 class="font-semibold text-[#6B6B6B]">
            {{ t("myProduct.totalStockQuantity") }}
          </h3>
          <span class="text-4xl font-bold text-white">{{ useAllStackInfo(product) }}</span>
        </div>
        <h1 class="text-2xl font-medium text-white">{{ t("myProduct.stockQuantity") }}</h1>
      </div>
      <button type="button" :aria-label="t('aria.close')" @click="store.closeStackInfo()">
        <img :src="close" alt="" loading="lazy" class="w-6.5 cursor-pointer" />
      </button>
    </div>
    <div class="border border-white/30" />
    <ul class="flex flex-col gap-5">
      <li v-for="color in groupedVariants(product).value" :key="color.hex" class="flex flex-col gap-5">
        <div class="flex items-center gap-2.5">
          <div class="h-5.5 w-5.5 rounded-full border border-white/30 shadow-sm" :style="{ backgroundColor: color.hex }" />
          <span class="text-sm font-bold text-white">
            {{ color.colorName }}
          </span>
          <span class="ml-auto text-[#6B6B6B]">{{ useColorStackInfo(product, color.hex) }} {{ t("common.pcs") }}</span>
        </div>
        <ul class="grid grid-cols-2 gap-2.5 md:grid-cols-4">
          <li
            v-for="size in color.sizes"
            :key="size.size"
            class="flex flex-col items-center gap-2.5 rounded-lg border border-white/30 bg-black px-15 py-2.5 font-semibold"
          >
            <span class="text-[#6B6B6B]">{{ size.size }}</span>
            <span class="text-white">{{ size.count }}</span>
          </li>
        </ul>
      </li>
    </ul>
  </BaseModal>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useAllStackInfo, useColorStackInfo, groupedVariants, useMyProductItemStore } from "@/entities/seller-item";
import type { Product } from "@/shared/model";

import close from "@/assets/icons/delete-close/delete.svg";
import { BaseModal } from "@/shared/ui/base-modal";

const props = defineProps<{
  product: Product | null;
}>();

const { t } = useI18n();
const store = useMyProductItemStore();
</script>
