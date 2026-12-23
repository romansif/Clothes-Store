<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useReviewFormStore } from "@/features/orders";
import { UiProductTextarea } from "@/shared/ui/product-textarea";

const { t } = useI18n();
const store = useReviewFormStore();
</script>

<template>
  <label class="flex w-full flex-col gap-2 lg:gap-4">
    <div class="flex gap-1">
      <h2 class="text-lg">{{ t("reviews.yourReview") }}</h2>
      <span class="text-red-500">*</span>
    </div>
    <div class="flex flex-col gap-4 font-semibold">
      <UiProductTextarea
        v-model="store.form.comment"
        class="border bg-white py-4 text-sm sm:px-6 sm:py-5"
        :placeholder="t('reviews.reviewPh')"
        :error-message="store.errors.comment"
      />
    </div>
  </label>
</template>
