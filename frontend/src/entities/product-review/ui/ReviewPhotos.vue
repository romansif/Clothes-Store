<template>
  <div
    class="font-montserrat fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
    @click="emit('toggleReview', [], 0)"
  >
    <div @click.stop class="flex flex-col items-center justify-center gap-15 md:flex-row">
      <div class="flex rounded-xl bg-white">
        <img
          :src="images[props.currentIndex]"
          alt=""
          loading="lazy"
          class="h-full w-full md:h-120 md:w-105 lg:h-180 lg:w-165"
        />
      </div>
      <div class="no-scrollbar flex gap-2.5 overflow-y-auto md:flex-col md:gap-5 lg:gap-10">
        <button
          v-for="thumb in thumbnails"
          :key="thumb.index"
          class="h-35 w-25 cursor-pointer rounded object-cover opacity-60 transition duration-300 hover:opacity-100"
          @click="emit('changePhoto', 'select', props.reviewImages, thumb.index)"
        >
          <img :src="thumb.src" alt="" loading="lazy" />
        </button>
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
