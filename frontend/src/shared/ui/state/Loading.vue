<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();
const letters = computed(() => [...t("brand.name")]);
</script>

<template>
  <div class="loading fixed inset-0 z-50 flex items-center justify-center bg-white px-6 ">
    <div class="flex flex-col items-center gap-8 sm:gap-10">
      <h1 class="flex text-5xl font-semibold tracking-widest text-[#414141] sm:text-6xl md:text-7xl" :aria-label="t('brand.name')">
        <span
            v-for="(char, i) in letters"
            :key="i"
            class="letter inline-block whitespace-pre"
            aria-hidden="true"
            :style="{ animationDelay: `${i * 120}ms` }"
        >
          {{ char }}
        </span>
      </h1>
      <div class="relative h-0.5 w-40 overflow-hidden rounded-full bg-[#d4d4d4]">
        <span class="bar-fill absolute inset-y-0 left-0 w-2/5 rounded-full bg-[#414141]"></span>
      </div>
      <p class="text-center text-xs font-medium tracking-[0.2em] text-[#6B6B6B] uppercase sm:tracking-[0.35em]">
        {{ t("common.loading") }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.loading {
  animation: loading-in 0.3s ease 0.15s both;
}

.letter {
  animation: letter-wave 1.6s ease-in-out infinite;
}

.bar-fill {
  animation: bar-slide 1.2s ease-in-out infinite;
}

@keyframes loading-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes letter-wave {
  0%,
  100% {
    opacity: 0.25;
    transform: translateY(0);
  }
  50% {
    opacity: 1;
    transform: translateY(-6px);
  }
}

@keyframes bar-slide {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(250%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .letter,
  .bar-fill {
    animation: none;
  }

  .bar-fill {
    width: 100%;
  }
}
</style>