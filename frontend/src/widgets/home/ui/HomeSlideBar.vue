<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { computed, onMounted, onUnmounted } from "vue";
import { HOME_SLIDES } from "@/widgets/home";
import { useSlideStore } from "@/shared/model";

const { t } = useI18n();
const store = useSlideStore();

const current = computed(() => HOME_SLIDES[store.activeSlide]);

let interval: ReturnType<typeof setInterval>;

onMounted(() => {
  interval = setInterval(() => {
    store.activeSlide = (store.activeSlide + 1) % HOME_SLIDES.length;
  }, 8000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>

<template>
  <div class="relative mt-6 w-full overflow-hidden rounded-2xl font-montserrat md:mt-12">
    <Transition name="slide" mode="out-in">
      <div :key="current.id" class="relative flex min-h-80 bg-black md:h-96 md:justify-between">
        <div
          style="filter: drop-shadow(0 0 8px rgba(255, 255, 255, 1))"
          class="relative z-10 flex min-w-0 flex-1 flex-col justify-center gap-2 px-5 py-8 sm:px-10 lg:px-20"
        >
          <div class="flex max-w-100 flex-col gap-1 text-gray-50">
            <div class="w-20 border-t-4 pb-4 md:w-40 md:pb-6"></div>
            <h2 class="break-after-all text-3xl font-semibold lg:text-5xl">
              {{ t(current.title) }}
            </h2>
            <h2 v-if="current.title1" class="break-after-all text-3xl font-semibold lg:text-5xl">
              {{ t(current.title1) }}
            </h2>
          </div>
          <p class="mt-2 max-w-110 text-sm text-gray-300 sm:text-base lg:text-lg">
            {{ t(current.text) }}
          </p>
          <div class="mt-5 flex md:mt-8">
            <router-link v-if="current.routeText" :to="{ name: current.routeName }" class="transition duration-500 hover:scale-108">
              <span class="border-b-2 pb-1.5 text-lg font-medium text-gray-200 lg:text-2xl">
                {{ t(current.routeText) }}
              </span>
            </router-link>
          </div>
        </div>
        <img
          :src="HOME_SLIDES[store.activeSlide].url"
          alt=""
          loading="eager"
          fetchpriority="high"
          class="absolute inset-0 h-full w-full object-cover opacity-40 xl:static xl:w-3/5 xl:rounded-r-2xl xl:opacity-80"
        />
      </div>
    </Transition>
  </div>
</template>
