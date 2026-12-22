<template>
  <div class="flex w-80 flex-col gap-6 rounded bg-white p-4.5 sm:w-160 md:w-full md:p-6.5 md:shadow-xl">
    <div class="flex flex-col gap-1">
      <h1 class="text-2xl font-semibold">{{ t("productForm.imageSlots") }}</h1>
      <h2 class="text-sm font-medium text-[#A3A3A3]">
        {{ t("productForm.imageSlotsHint") }}
      </h2>
    </div>
    <div class="grid w-full gap-6 md:flex">
      <button
        type="button"
        class="h-90 w-full cursor-pointer overflow-hidden rounded-lg border border-gray-300 bg-gray-50 transition duration-400 hover:scale-105 hover:bg-gray-100 md:w-90"
        @click="onPickImage(1)"
      >
        <img
          v-if="pureCards(props.product)[0]"
          :src="pureCards(props.product)[0]"
          alt=""
          loading="lazy"
          class="h-90 w-full transition duration-400 md:w-90"
        />
        <div v-else class="p-4 text-mauve-100">
          <span class="rounded-full bg-black px-2 py-1.5 font-bold">{{ t("productForm.mainPhoto") }}</span>
        </div>
      </button>
      <div class="grid grid-cols-2 gap-x-3 gap-y-3">
        <button
            type="button"
          v-for="index in [1, 2, 3, 4]"
          :key="index"
          class="h-43.5 w-full cursor-pointer overflow-hidden rounded-lg border border-gray-300 bg-gray-50 transition duration-400 hover:scale-105 hover:bg-gray-100 md:w-38 lg:w-43.5"
          @click="onPickImage(index)"
        >
          <img
            v-if="pureCards(props.product)[index]"
            :src="pureCards(props.product)[index]"
            alt=""
            loading="lazy"
            class="h-43.5 w-full transition duration-400 md:w-43.5"
          />
          <div v-else class="p-4 text-mauve-500">
            <span class="rounded-full border border-gray-400 bg-gray-100 px-2 py-1.5 font-bold">
              {{ t("productForm.photo", index) }}
            </span>
          </div>
        </button>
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
    <ImageUploads ref="uploader" @change="(e) => editProductImages({ product, event: e })" />
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { onMounted, useTemplateRef } from "vue";
import { useEditProductImages } from "@/features/product-form";
import { productHelper } from "@/shared/lib";
import { ImageUploads } from "@/shared/ui/image-uploads";
import { type Product, useProductStore } from "@/shared/model";

const props = defineProps<{
  product: Product;
}>();

const { t } = useI18n();
const store = useProductStore();
const { editProductImages } = useEditProductImages();
const { pureCards, productInfoPreview } = productHelper();
const uploader = useTemplateRef("uploader");
const onPickImage = (index?: number) => {
  uploader.value?.open(index);
};

onMounted(async () => {
  if (props.product && Array.isArray(props.product.images) && props.product.images[0]) {
    store.activeProductImg = productInfoPreview(props.product) ?? "";
  }
});
</script>
