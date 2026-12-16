<template>
  <div class="flex flex-col">
    <div class="flex gap-1">
      <h2 class="text-lg">{{ t("reviews.yourRating") }}</h2>
      <span class="text-red-500">*</span>
    </div>
    <div class="mt-4 flex items-center">
      <div class="flex items-center gap-2 sm:gap-4">
        <img
          v-for="rating in props.ratings"
          :key="rating"
          :src="ratingSrc(rating)"
          alt=""
          :class="ratingStar(reviewForm.rating, rating)"
          @click="emit('addRating', rating)"
        />
      </div>
      <span class="hidden text-sm text-[#A3A3A3] ml-auto sm:flex">{{ t("reviews.tapToRate") }}</span>
    </div>
    <span v-if="reviewFormMessages.rating" class="mt-4 text-xs font-semibold text-red-600">{{
      t(reviewFormMessages.rating)
    }}</span>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { ratingSrc, ratingStar, reviewForm, reviewFormMessages } from "@/features/orders";

const props = defineProps<{
  ratings: number[];
}>();

const emit = defineEmits<{
  addRating: [rating: number];
}>();

const { t } = useI18n();
</script>
