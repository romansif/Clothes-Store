<template>
  <div class="flex flex-col gap-2 lg:gap-4">
    <div class="flex flex-col">
      <div class="flex items-center gap-1">
        <h2 class="text-lg">{{ t("reviews.addPhotos") }}</h2>
        <span class="text-[#6B6B6B]">{{ t("common.optional") }}</span>
      </div>
      <span class="text-sm text-[#6B6B6B]">{{ t("reviews.addPhotosHint") }}</span>
    </div>
    <div class="flex gap-2">
      <div class="mt-auto flex flex-col gap-2">
        <div class="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-4 sm:gap-4">
          <button
            type="button"
            v-for="index in [1, 2, 3, 4]"
            :key="index"
            @click="onPickImage(index)"
            class="h-35 w-30 cursor-pointer overflow-hidden rounded-lg border border-gray-300 bg-gray-50 transition duration-400 hover:scale-105 hover:bg-gray-100"
          >
            <img
              v-if="store.itemPreview[index]"
              :src="store.itemPreview[index]"
              alt=""
              loading="eager"
              class="h-35 w-30 transition duration-400"
            />
            <div v-else class="flex justify-center py-12 font-extralight">
              <span class="text-4xl text-[#6B6B6B]">+</span>
            </div>
          </button>
        </div>
      </div>
    </div>
    <ImageUploads ref="uploader" @change="onFilesSelected" />
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useTemplateRef } from "vue";
import { useProductStore } from "@/shared/model";
import { ImageUploads } from "@/shared/ui/image-uploads";
import { productHelper } from "@/shared/lib";

const { t } = useI18n();
const store = useProductStore();
const { onFilesSelected } = productHelper();
const uploader = useTemplateRef("uploader");
const onPickImage = (index?: number) => {
  uploader.value?.open(index);
};
</script>
