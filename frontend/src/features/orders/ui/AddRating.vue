<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { ratingSrc, ratingStar, useReviewFormStore } from "@/features/orders";

const props = defineProps<{
  ratings: number[];
}>();

const emit = defineEmits<{
  addRating: [rating: number];
}>();

const { t } = useI18n();
const store = useReviewFormStore();
</script>

<template>
  <div class="flex flex-col">
    <div class="flex gap-1">
      <h2 class="text-lg">{{ t("reviews.yourRating") }}</h2>
      <span class="text-red-500">*</span>
    </div>
    <div class="mt-4 flex items-center">
      <div class="flex items-center gap-2 sm:gap-4">
        <button
          type="button"
          v-for="rating in props.ratings"
          :key="rating"
          :aria-label="t('aria.selectItem')"
          :class="ratingStar(store.form.rating, rating)"
          @click="emit('addRating', rating)"
        >
          <img :src="ratingSrc(rating)" alt="" loading="lazy" />
        </button>
      </div>
      <span class="ml-auto hidden text-sm text-[#6B6B6B] sm:flex">{{ t("reviews.tapToRate") }}</span>
    </div>
    <span v-if="store.errors.rating" class="mt-4 text-xs font-semibold text-red-600">{{ t(store.errors.rating) }}</span>
  </div>
</template>
