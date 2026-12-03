<template>
  <div
    @click="emit('toggleReview', [], 0)"
    class="font-montserrat fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(0,0,0,0.5)]"
  >
    <div @click.stop class="flex max-h-full flex-col items-center justify-center gap-4 overflow-y-auto md:flex-row md:gap-15">
      <div class="flex rounded-xl bg-white">
        <img :src="images[props.currentIndex]" alt="" class="h-auto max-h-[60vh] w-full max-w-160 object-contain md:h-190 md:max-h-[85vh] md:w-160" />
      </div>
      <div class="flex flex-row gap-3 md:flex-col md:gap-9">
        <img
          v-for="thumb in thumbnails"
          :key="thumb.index"
          :src="thumb.src"
          alt=""
          class="h-16 w-16 cursor-pointer rounded object-cover md:h-30 md:w-30 opacity-60 transition duration-300 hover:opacity-100"
          @click="emit('changePhoto', 'select', props.reviewImages, thumb.index)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useReviewPhotos } from "@/entities/product-review";
import type { ImageItem } from "@/shared/model";

const props = defineProps<{
  currentIndex: number;
  reviewImages: ImageItem[];
}>();

const emit = defineEmits<{
  toggleReview: [array: [], index: number];
  changePhoto: [type: "next" | "prev" | "select", images: ImageItem[], index: number];
}>();

const { images, thumbnails } = useReviewPhotos(props);
</script>
