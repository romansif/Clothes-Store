<template>
  <div class="font-montserrat relative w-full overflow-hidden rounded-2xl xl:w-230">
    <Transition name="slide" mode="out-in">
      <div :key="current.id" class="flex h-55 justify-between bg-black">
        <div
          style="filter: drop-shadow(0 0 8px rgba(255, 255, 255, 1))"
          class="flex w-full flex-col justify-center gap-3 px-5 sm:w-100 sm:px-10 lg:px-15"
        >
          <h2 class="text-2xl font-semibold text-gray-50">
            {{ t(current.title) }}
          </h2>
          <p class="mt-2 break-after-all text-sm text-gray-300">
            {{ t(current.text) }}
          </p>
        </div>
        <img :src="current.url" alt="" class="hidden w-1/2 rounded-r-2xl object-cover opacity-90 sm:block lg:w-130" />
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { computed, onMounted, onUnmounted } from "vue";
import { MAIN_SLIDES } from "@/widgets/navigation";
import { activeSlide } from "@/shared/model";

const { t } = useI18n();


const current = computed(() => MAIN_SLIDES[activeSlide.value]);

let interval: ReturnType<typeof setInterval>;

onMounted(() => {
  interval = setInterval(() => {
    activeSlide.value = (activeSlide.value + 1) % MAIN_SLIDES.length;
  }, 4000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>
>
