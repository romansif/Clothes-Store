<template>
  <div class="flex w-full flex-col gap-6 rounded bg-white p-4 shadow-xl sm:p-6.5">
    <div class="flex flex-col gap-1">
      <h1 class="text-2xl font-semibold">{{ t("productForm.imageSlots") }}</h1>
      <h2 class="text-sm font-medium text-[#A3A3A3]">
        {{ t("productForm.imageSlotsHint") }}
      </h2>
    </div>
    <div class="flex flex-col gap-6 lg:flex-row">
      <div
        class="aspect-square w-full max-w-90 cursor-pointer overflow-hidden rounded-lg border border-gray-300 bg-gray-50 transition duration-400 hover:scale-105 hover:bg-gray-100"
        @click="openSelectImage(1)"
      >
        <img v-if="itemPreview[1]" :src="itemPreview[1]" alt="" class="h-full w-full object-cover transition duration-400" />
        <div v-else class="p-4 text-mauve-100">
          <span class="rounded-full bg-black px-2 py-1.5 font-bold">{{ t("productForm.mainPhoto") }}</span>
        </div>
      </div>
      <div class="grid w-full grid-cols-2 gap-3 sm:grid-cols-4 lg:w-auto lg:grid-cols-2">
        <div
          v-for="index in [2, 3, 4, 5]"
          :key="index"
          class="aspect-square w-full cursor-pointer lg:h-43.5 lg:w-43.5 overflow-hidden rounded-lg border border-gray-300 bg-gray-50 transition duration-400 hover:scale-105 hover:bg-gray-100"
          @click="openSelectImage(index)"
        >
          <img
            v-if="itemPreview[index]"
            :src="itemPreview[index]"
            alt=""
            class="h-full w-full object-cover transition duration-400"
          />
          <div v-else class="p-4 text-mauve-500">
            <span class="rounded-full border border-gray-400 bg-gray-100 px-2 py-1.5 font-bold">
              {{ t("productForm.photo", index) }}
            </span>
          </div>
        </div>
      </div>
    </div>
    <div class="flex flex-col gap-4">
      <h2 class="text-sm font-medium text-[#A3A3A3]">
        {{ t("productForm.firstPhotoHint") }}
      </h2>
      <h2 class="text-sm font-medium text-[#A3A3A3]">
        {{ t("productForm.formats") }}
      </h2>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { itemPreview, productHelper } from "@/shared/lib";

const { t } = useI18n();
const { openSelectImage } = productHelper();
</script>
