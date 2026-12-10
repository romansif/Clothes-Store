<template>
  <div
    v-if="product"
    class="font-montserrat fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
    @click="toggleStackInfo"
  >
    <div @click.stop class="flex flex-col gap-5 rounded-xl bg-[#111111] p-5">
      <div class="flex items-start">
        <div class="flex flex-col gap-5">
          <div class="flex flex-col gap-2.5">
            <h3 class="font-semibold text-[#A3A3A3]">
              {{ t("myProduct.totalStockQuantity") }}
            </h3>
            <span class="text-4xl font-bold text-white">{{ useAllStackInfo(product) }}</span>
          </div>
          <h1 class="text-2xl font-medium text-white">{{ t("myProduct.stockQuantity") }}</h1>
        </div>
        <button @click="toggleStackInfo">
          <img :src="close" alt="" class="ml-auto w-6.5 cursor-pointer" />
        </button>
      </div>
      <div class="border border-white/30" />
      <ul class="flex flex-col gap-5">
        <li v-for="color in groupedVariants(product).value" :key="color.hex" class="flex flex-col gap-5">
          <div class="flex items-center gap-2.5">
            <div
              class="h-5.5 w-5.5 rounded-full border border-white/30 shadow-sm"
              :style="{ backgroundColor: color.hex }"
            />
            <span class="text-sm font-bold text-white">
              {{ color.colorName }}
            </span>
            <span class="ml-auto text-[#A3A3A3]"
              >{{ useColorStackInfo(product, color.hex) }} {{ t("common.pcs") }}</span
            >
          </div>
          <ul class="flex flex-wrap gap-2.5">
            <li
              v-for="size in color.sizes"
              :key="size.size"
              class="flex flex-col items-center gap-2.5 rounded-lg border border-white/30 bg-black px-15 py-2.5 font-semibold"
            >
              <span class="text-[#A3A3A3]">{{ size.size }}</span>
              <span class="text-white">{{ size.count }}</span>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useAllStackInfo, useColorStackInfo, groupedVariants } from "@/entities/my-product-item";
import { toggleStackInfo } from "@/entities/my-product-item";
import type { Product } from "@/shared/model";

import close from "@/assets/icons/delete-close/delete.svg";

const props = defineProps<{
  product: Product;
}>();

const { t } = useI18n();
</script>
