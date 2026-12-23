<template>
  <li class="flex flex-col gap-2 border-t border-[#D9D9D9] py-5">
    <div class="flex w-full gap-10 font-medium">
      <img :src="props.userAvatar()" alt="" loading="lazy" class="h-15.5 rounded-full bg-[#D9D9D9]" />
      <div class="flex flex-1 flex-col gap-2.5">
        <div class="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex flex-col gap-2.5">
            <div class="flex items-center gap-1 text-lg">
              <span>{{ props.review.user.name }}</span>
              <span v-if="review.user.surName">{{ props.review.user.surName[0] }}.</span>
            </div>
            <p class="hidden sm:flex">{{ props.review.comment }}</p>
          </div>
          <div class="flex flex-col gap-2.5">
            <span class="font-montserrat text-[#6B6B6B] sm:ml-auto">
              {{ props.review.created_at }}
            </span>
            <div class="flex gap-1.5 sm:justify-end md:gap-2.5">
              <img
                v-for="index in Math.ceil(props.review.rating)"
                :key="index"
                :src="starCountSrc(index, props.review.rating)"
                alt=""
                loading="lazy"
                class="w-8"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-2.5 flex flex-col gap-5">
      <p class="flex sm:hidden">{{ props.review.comment }}</p>
      <div class="grid grid-cols-2 gap-5 gap-y-2.5 md:grid-cols-4 lg:gap-0">
        <button
          type="button"
          v-for="(img, index) in reviewAngel(props.review.images)"
          :key="index"
          :aria-label="t('aria.openPhoto')"
          @click="emit('toggleReview', props.review.images, index)"
        >
          <img
            :src="img"
            alt=""
            loading="lazy"
            class="h-full w-full cursor-pointer overflow-hidden rounded-lg border border-gray-300 bg-gray-50 md:h-60 md:w-45 lg:h-70 lg:w-55"
          />
        </button>
      </div>
    </div>
  </li>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { ratingHelper } from "@/entities/product-review";
import type { ImageItem, Review } from "@/shared/model";

const props = defineProps<{
  review: Review;
  userAvatar: () => string;
}>();

const emit = defineEmits<{
  toggleReview: [array: ImageItem[] | undefined, index: number];
}>();

const { t } = useI18n();
const { starCountSrc, reviewAngel } = ratingHelper();
</script>
