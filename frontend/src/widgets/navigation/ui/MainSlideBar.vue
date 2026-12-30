<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { computed, onMounted, onUnmounted } from "vue";
import { MAIN_SLIDES } from "@/widgets/navigation";
import { useSlideStore } from "@/shared/model";

const { t } = useI18n();
const store = useSlideStore();

const current = computed(() => MAIN_SLIDES[store.activeSlide]);

let interval: ReturnType<typeof setInterval>;

onMounted(() => {
  interval = setInterval(() => {
    store.activeSlide = (store.activeSlide + 1) % MAIN_SLIDES.length;
  }, 4000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>

<template>
  <div class="font-montserrat relative w-full max-w-230 overflow-hidden rounded-2xl ">
    <Transition name="slide" mode="out-in">
      <div :key="current.id" class="relative flex min-h-55 bg-black md:h-55 md:justify-between">
        <div
          style="filter: drop-shadow(0 0 8px rgba(255, 255, 255, 1))"
          class="relative z-10 flex min-w-0 flex-1 flex-col justify-center gap-3 px-5 py-6 sm:px-10 lg:px-15"
        >
          <h2 class="text-xl font-semibold text-gray-50 lg:text-2xl">
            {{ t(current.title) }}
          </h2>
          <p class="max-w-70 text-sm text-gray-300 sm:mt-2">
            {{ t(current.text) }}
          </p>
        </div>
        <img
          :src="current.url"
          alt=""
          loading="eager"
          fetchpriority="high"
          class="absolute inset-0 h-full w-full object-cover opacity-40 md:static md:w-1/2 md:rounded-r-2xl md:opacity-90 lg:w-130"
        />
      </div>
    </Transition>
  </div>
</template>
>
