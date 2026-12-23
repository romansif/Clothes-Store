<template>
  <BaseModal panel-class="flex flex-col items-center justify-center gap-15 md:flex-row" @close="emit('toggleReview', [], 0)">
    <div class="flex rounded-xl bg-white">
      <img :src="images[props.currentIndex]" alt="" loading="lazy" class="h-full w-full md:h-120 md:w-105 lg:h-180 lg:w-165" />
    </div>
    <div class="no-scrollbar flex gap-2.5 overflow-y-auto md:flex-col md:gap-5 lg:gap-10">
      <button
        type="button"
        v-for="thumb in thumbnails"
        :key="thumb.index"
        :aria-label="t('aria.nextPhoto')"
        class="h-35 w-25 cursor-pointer rounded object-cover opacity-60 transition duration-300 hover:opacity-100"
        @click="emit('changePhoto', 'select', props.reviewImages, thumb.index)"
      >
        <img :src="thumb.src" alt="" loading="lazy" />
      </button>
    </div>
  </BaseModal>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useReviewPhotos } from "@/entities/product-review";
import { BaseModal } from "@/shared/ui/base-modal";
import type { ImageItem } from "@/shared/model";

const props = defineProps<{
  currentIndex: number;
  reviewImages: ImageItem[];
}>();

const emit = defineEmits<{
  toggleReview: [array: [], index: number];
  changePhoto: [type: "next" | "prev" | "select", images: ImageItem[], index: number];
}>();

const { t } = useI18n();
const { images, thumbnails } = useReviewPhotos(props);
</script>
