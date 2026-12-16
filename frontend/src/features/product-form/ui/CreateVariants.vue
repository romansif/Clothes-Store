<template>
  <div class="mt-6 flex w-80 flex-col gap-6 rounded bg-white p-4.5 sm:w-160 md:w-full md:p-6.5 md:shadow-xl">
    <div class="flex w-full flex-col gap-3">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label class="flex gap-1 text-xs font-semibold tracking-wider">
          {{ t("productForm.quantity") }}
          <span class="text-red-500">*</span>
        </label>
        <div
          class="font-montserrat relative inline-grid auto-cols-fr grid-flow-col items-center gap-2 rounded-full border border-white bg-white p-1 text-sm font-semibold"
        >
          <span
            class="pointer-events-none absolute top-1 bottom-1 left-1 rounded-full bg-black transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            :style="indicatorStyle"
          />
          <button
            v-for="mode in MODES"
            :key="mode.code"
            type="button"
            :class="[
              'relative z-10 cursor-pointer rounded-full px-2 py-2 tracking-widest transition-colors duration-300 sm:px-4',
              countMode === mode.code ? 'text-white' : 'text-black',
            ]"
            @click="countMode = mode.code"
          >
            {{ t(`countMode.${mode.code}`) }}
          </button>
        </div>
      </div>
      <div v-if="countMode === 'SAME'" class="flex flex-col gap-3 md:flex-row md:items-center md:gap-0">
        <UiInput
          v-model="createProductForm.quantity"
          @input="toggleAllVariants"
          :placeholder="t('productForm.quantityPh')"
          class="w-75"
          variant="createProduct"
          :error-message="createProductFormErrorMessages.quantity ? createProductFormErrorMessages.quantity : ''"
        />
        <span class="w-85 text-sm font-medium text-[#A3A3A3] md:ml-auto">
          {{ t("productForm.sameHint") }}
        </span>
      </div>
      <div v-else class="pt-3">
        <template v-if="moreCreateItemForm.colors?.length && moreCreateItemForm.sizes?.length">
          <ul class="flex flex-col divide-y divide-neutral-200 border-t-2 sm:hidden">
            <li v-for="color in moreCreateItemForm.colors" :key="color.hex" class="flex flex-col gap-3 py-4">
              <div :title="color.hex" class="flex items-center gap-2">
                <span
                  :style="{ background: color.hex }"
                  class="h-10 w-10 shrink-0 rounded-full border-2 border-gray-300 shadow-sm"
                />
                <span class="text-xs font-bold text-black uppercase">{{ color.colorName }}</span>
              </div>
              <div class="grid grid-cols-[repeat(auto-fill,minmax(4.5rem,1fr))] gap-2 sm:gap-3">
                <label v-for="size in moreCreateItemForm.sizes" :key="size" class="flex flex-col items-center gap-1">
                  <span class="text-xs font-medium text-[#A3A3A3]">{{ size }}</span>
                  <input
                    v-model="toggleQuantity(color.hex, color.colorName, size).count"
                    type="number"
                    inputmode="numeric"
                    min="0"
                    step="1"
                    placeholder="0"
                    :aria-label="`${color.colorName}, ${size}`"
                    class="h-10 w-full max-w-20 rounded-sm border-2 border-gray-300 text-center text-base outline-none"
                  />
                </label>
              </div>
            </li>
          </ul>
          <div class="hidden overflow-x-auto sm:block">
            <table class="w-full border-collapse text-left">
              <thead class="border-b-2">
                <tr>
                  <th class="pb-4 font-medium">{{ t("productForm.colors") }}</th>
                  <th
                    v-for="size in moreCreateItemForm.sizes"
                    :key="size"
                    class="min-w-16 pb-4 text-center font-medium"
                  >
                    {{ size }}
                  </th>
                </tr>
              </thead>
              <tbody class="divide-y divide-neutral-200">
                <tr v-for="color in moreCreateItemForm.colors" :key="color.hex">
                  <td :title="color.hex">
                    <div class="flex items-center gap-2">
                      <span
                        :style="{ background: color.hex }"
                        class="h-10 w-10 shrink-0 rounded-full border-2 border-gray-300 shadow-sm"
                      />
                      <span class="text-xs font-bold whitespace-nowrap text-black uppercase">
                        {{ color.colorName }}
                      </span>
                    </div>
                  </td>
                  <td v-for="size in moreCreateItemForm.sizes" :key="size" class="py-6 text-center">
                    <input
                      v-model="toggleQuantity(color.hex, color.colorName, size).count"
                      type="number"
                      min="0"
                      step="1"
                      placeholder="0"
                      :aria-label="`${color.colorName}, ${size}`"
                      class="h-10 w-20 rounded-sm border-2 border-gray-300 text-center outline-none"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
        <div class="flex justify-center">
          <span
            v-if="!moreCreateItemForm.colors?.length && !moreCreateItemForm.sizes?.length"
            class="py-8 text-center text-[#A3A3A3]"
          >
            {{ t("productForm.selectBoth") }}
          </span>
          <span v-else-if="!moreCreateItemForm.colors?.length" class="py-8 text-center text-[#A3A3A3]">
            {{ t("productForm.selectColors") }}
          </span>
          <span v-else-if="!moreCreateItemForm.sizes?.length" class="py-8 text-center text-[#A3A3A3]">
            {{ t("productForm.selectSizes") }}
          </span>
        </div>
        <span v-if="moreCreateItemFormErrorMessages.variants" class="text-xs text-red-600">
          {{ t(moreCreateItemFormErrorMessages.variants) }}
        </span>
      </div>
    </div>
    <div class="flex w-full flex-col gap-3">
      <div class="flex items-center justify-between">
        <span class="flex gap-1 text-xs font-semibold tracking-wider">
          {{ t("productForm.sizesLabel") }}
          <span class="text-red-500">*</span>
        </span>
        <span class="ml-auto text-xs font-medium text-[#A3A3A3]">
          {{ t("productForm.sizesCount", moreCreateItemForm.sizes.length) }}
        </span>
      </div>
      <div class="flex flex-wrap gap-6">
        <img
          v-for="size in SIZES"
          :key="size.name"
          :src="size.url"
          alt=""
          :class="[
            size.class,
            moreCreateItemForm.sizes.includes(size.name)
              ? 'w-13 scale-110 rounded-full transition duration-400 sm:w-15'
              : 'w-13 rounded-full transition duration-400 hover:scale-110 sm:w-15',
          ]"
          @click="toggleSize(size.name)"
        />
      </div>
      <span v-if="moreCreateItemFormErrorMessages.sizes" class="text-xs text-red-600">
        {{ t(moreCreateItemFormErrorMessages.sizes) }}
      </span>
    </div>
    <div class="flex w-full flex-col gap-3">
      <div class="flex items-center justify-between">
        <label class="flex gap-1 text-xs font-semibold tracking-wider">
          {{ t("productForm.colorsLabel") }}
          <span class="text-red-500">*</span>
        </label>
        <span class="ml-auto text-xs font-medium text-[#A3A3A3]">
          {{ t("productForm.colorsCount", moreCreateItemForm.colors.length) }}
        </span>
      </div>
      <div class="flex flex-wrap gap-6">
        <div
          v-for="color in moreCreateItemForm.colors"
          :key="color.hex"
          class="h-13 w-13 scale-110 rounded-full border-2 border-[#A3A3A3] transition-all duration-300 sm:h-15 sm:w-15"
          :title="color.hex"
          :style="{ background: color.hex }"
          @click="toggleColor(color.hex, $event)"
        ></div>
        <label
          v-if="moreCreateItemForm.colors?.length < 6"
          title="Выбрать любой цвет"
          class="relative flex h-13.5 w-13.5 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-gray-300 bg-white text-2xl font-light text-gray-400 transition-all duration-400 hover:scale-108 hover:border-black hover:text-black sm:h-16 sm:w-16"
          >+
          <input
            @change="toggleColor(($event.target as HTMLInputElement).value, $event)"
            type="color"
            class="absolute inset-0 h-full cursor-pointer opacity-0"
          />
        </label>
      </div>
      <span v-if="moreCreateItemFormErrorMessages.colors" class="text-xs text-red-600">
        {{ t(moreCreateItemFormErrorMessages.colors) }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import {
  createProductForm,
  createProductFormErrorMessages,
  moreCreateItemForm,
  moreCreateItemFormErrorMessages,
  SIZES,
} from "@/shared/model";
import { MODES, productFormHelper, reactiveClearErrorsOnChange, useProductForm } from "@/shared/lib";
import { UiInput } from "@/shared/ui/input";

const { t } = useI18n();
const { toggleAllVariants, toggleQuantity, toggleSize, toggleColor, countMode } = productFormHelper();
const { indicatorStyle } = useProductForm(countMode);

reactiveClearErrorsOnChange(moreCreateItemForm, moreCreateItemFormErrorMessages);
</script>
