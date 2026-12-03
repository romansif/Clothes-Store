<template>
  <div class="font-montserrat relative mt-12 w-full overflow-hidden rounded-2xl">
    <Transition name="slide" mode="out-in">
      <div :key="current.id" class="flex min-h-80 justify-between bg-black md:h-96">
        <div
          style="filter: drop-shadow(0 0 8px rgba(255, 255, 255, 1))"
          class="flex flex-col justify-center gap-2 px-5 py-6 sm:px-10 lg:px-20"
        >
          <div class="flex w-full max-w-100 flex-col gap-1 text-gray-50">
            <div class="w-40 border-t-4 pb-6"></div>
            <h2 class="break-after-all text-2xl font-semibold sm:text-4xl lg:text-5xl">
              {{ t(current.title) }}
            </h2>
            <h2 v-if="current.title1" class="text-2xl font-semibold break-all sm:text-4xl lg:text-5xl">
              {{ t(current.title1) }}
            </h2>
          </div>
          <p class="mt-2 max-w-110 text-base text-gray-300 sm:text-lg">
            {{ t(current.text) }}
          </p>
          <div class="mt-6 flex w-full max-w-110 items-center justify-between sm:mt-8">
            <router-link
              v-if="current.routeText"
              :to="{ name: current.routeName }"
              class="transition duration-500 hover:scale-108"
            >
              <span class="w-fit cursor-pointer break-after-all border-b-2 pb-1.5 text-lg font-medium sm:text-2xl text-gray-200">
                {{ t(current.routeText) }}
              </span>
            </router-link>
          </div>
        </div>
        <img :src="HOME_SLIDES[activeSlide].url" alt="" class="hidden rounded-r-2xl object-cover opacity-75 md:block md:w-2/5 lg:w-auto" />
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { computed, onMounted, onUnmounted } from "vue";
import { HOME_SLIDES } from "@/widgets/home";
import { activeSlide } from "@/shared/model";

const { t } = useI18n();

const current = computed(() => HOME_SLIDES[activeSlide.value]);

let interval: ReturnType<typeof setInterval>;

onMounted(() => {
  interval = setInterval(() => {
    activeSlide.value = (activeSlide.value + 1) % HOME_SLIDES.length;
  }, 8000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>
