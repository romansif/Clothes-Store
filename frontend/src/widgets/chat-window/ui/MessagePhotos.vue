<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)] font-montserrat" @click="store.toggleMessagePhotos([], 0)">
    <div @click.stop class="flex items-center justify-center">
      <button
        type="button"
        :class="[
          'absolute left-5 cursor-pointer rounded-full bg-[#A3A3A3] p-2.5 transition duration-400 hover:bg-gray-200',
          store.currentIndex === 0 && 'invisible',
        ]"
        @click.stop="changeMessagePhoto('prev')"
      >
        <img :src="arrow" alt="" loading="lazy" class="w-10 rotate-180" />
      </button>
      <div class="flex flex-col items-center gap-10">
        <img :src="images[store.currentIndex]" alt="" loading="lazy" class="max-h-[85vh] max-w-[85vw] rounded-xl object-contain" />
        <div class="fixed bottom-5 left-1/2 flex max-w-[90vw] -translate-x-1/2 items-center gap-2.5 overflow-x-auto p-1">
          <button
            type="button"
            v-for="thumb in thumbnails"
            :key="thumb.number"
            class="h-30 w-25 cursor-pointer rounded object-cover opacity-60"
            @click="changeMessagePhoto('select', thumb.index)"
          >
            <img :src="thumb.src" alt="" loading="lazy" />
          </button>
        </div>
      </div>
      <button
        type="button"
        :class="[
          'absolute right-5 cursor-pointer rounded-full bg-[#A3A3A3] p-2.5 transition duration-400 hover:bg-gray-200',
          store.currentIndex >= images.length - 1 && 'invisible',
        ]"
        @click.stop="changeMessagePhoto('next')"
      >
        <img :src="arrow" alt="" loading="lazy" class="w-10" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { changeMessagePhoto, useMessagePhotos, useMessagePhotosStore } from "@/widgets/chat-window";

import arrow from "@/assets/icons/arrows/arrow-gray.svg";

const store = useMessagePhotosStore();
const { images, thumbnails } = useMessagePhotos();
</script>
