<template>
  <Loading v-if="isPending" />
  <div
    class="font-montserrat fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
    @click="actions.closeReviewModal()"
  >
    <form
      class="no-scrollbar flex h-full w-full flex-col gap-2 overflow-y-auto rounded-xl bg-white p-5 lg:h-fit lg:w-fit"
      @click.stop
      @submit.prevent="createReview(user)"
    >
      <UiButton :name="t('common.exit')" variant="exitClose" @click="actions.closeReviewModal()" />
      <div class="flex flex-col gap-2 border-b pb-4">
        <h1 class="text-2xl font-bold">{{ t("reviews.create") }}</h1>
        <span class="text-sm text-[#A3A3A3]">
          {{ t("reviews.writeHint") }}
        </span>
      </div>
      <div class="mt-4 flex flex-col gap-2 lg:gap-4">
        <AddRating :ratings="review.RATINGS" @add-rating="addRating" />
        <AddReview />
        <AddPhotos />
      </div>
      <div class="mt-4 flex justify-end">
        <UiButton type="submit" :name="t('reviews.create')" variant="replaceAndReview" />
      </div>
      <input
        type="file"
        @change="onFilesSelected"
        class="hidden"
        :ref="
          (el) => {
            product.fileInput = el as HTMLInputElement;
          }
        "
        multiple
        accept="image/*"
      />
    </form>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useUserData, clearErrorsOnChange, productHelper } from "@/shared/lib";
import {
  addRating,
  useCreateReview,
  useReviewFormModalStore,
  useReviewFormStore,
  AddRating,
  AddReview,
  AddPhotos,
} from "@/features/orders";
import {useProductStore, useReviewStore} from "@/shared/model";
import { UiButton } from "@/shared/ui/button";
import { Loading } from "@/shared/ui/state";

const { t } = useI18n();
const product = useProductStore()
const store = useReviewFormStore()
const review = useReviewStore();
const actions = useReviewFormModalStore()
const { user } = useUserData();
const { onFilesSelected } = productHelper();
const { createReview, isPending } = useCreateReview();

clearErrorsOnChange(store.form, store.errors);
</script>
