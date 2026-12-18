<template>
  <div
    class="font-montserrat fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
    @click="toggleSizeGuide"
  >
    <div @click.stop class="flex h-full w-full flex-col gap-5 bg-white p-5 md:h-fit md:w-175 md:gap-2 md:rounded-xl">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-medium">{{ t("sizeGuide.title") }}</h1>
        <button @click="toggleSizeGuide">
          <img :src="close" alt="" class="w-6.5 cursor-pointer" />
        </button>
      </div>
      <div class="mt-2.5 flex flex-col gap-5 md:gap-2">
        <p class="text-sm leading-7">
          {{ t("sizeGuide.intro") }}
        </p>
        <div class="flex items-center justify-end gap-2 font-medium">
          <button
            type="button"
            @click="unit = 'IN'"
            :class="[
              'rounded-full px-5 py-2 text-sm tracking-widest transition duration-700',
              unit === 'IN' ? 'bg-black text-white' : 'text-neutral-500 hover:text-black',
            ]"
          >
            {{ t("sizeGuide.inches") }}
          </button>
          <button
            type="button"
            @click="unit = 'CM'"
            :class="[
              'rounded-full px-4 py-2 text-sm tracking-widest transition duration-700',
              unit === 'CM' ? 'bg-black text-white' : 'text-neutral-500 hover:text-black',
            ]"
          >
            {{ t("sizeGuide.cm") }}
          </button>
        </div>
        <div class="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0" v-horizontal-scroll>
          <table v-if="props.product" class="w-full border-collapse items-center">
            <thead>
              <tr v-if="props.product.category !== 'Shoes'" class="border-b border-neutral-400">
                <th class="px-4 py-4 text-left tracking-wider uppercase">{{ t("sizeGuide.size") }}</th>
                <th
                  v-for="size in store.SIZES"
                  :key="size.name"
                  class="font-montserrat px-4 py-4 text-center tracking-wider uppercase"
                >
                  {{ size.name }}
                </th>
              </tr>
              <tr v-else class="border-b border-neutral-400">
                <th class="px-4 py-4 text-left tracking-wider uppercase">{{ t("sizeGuide.size") }}</th>
                <th
                  v-for="size in shoesSizes(product).value"
                  :key="size.name"
                  class="font-montserrat px-4 py-4 text-center tracking-wider uppercase"
                >
                  {{ size.name }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="row in formatterSizeGuide(product)"
                :key="row.name"
                class="border-b border-neutral-200 text-sm"
              >
                <th class="px-4 py-4 text-left font-normal">
                  {{ t(row.name) }}
                </th>
                <td
                  v-for="(value, i) in row.values"
                  :key="i"
                  class="font-montserrat px-4 py-4 text-center text-neutral-600"
                >
                  {{ value }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="mt-3 flex flex-col gap-5 md:gap-2">
          <h2 class="font-medium">{{ t("sizeGuide.returnsTitle") }}</h2>
          <p class="text-sm">
            {{ t("sizeGuide.returnsText") }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useProductStore } from "@/shared/model";
import { vHorizontalScroll } from "@/shared/lib";
import { formatterSizeGuide, shoesSizes, toggleSizeGuide, unit } from "@/features/product-info";
import type { Product } from "@/shared/model";

import close from "@/assets/icons/delete-close/delete.svg";

const props = defineProps<{
  product: Product;
}>();

const { t } = useI18n();
const store = useProductStore()
</script>
