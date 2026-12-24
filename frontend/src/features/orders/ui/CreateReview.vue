<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useUserData, clearErrorsOnChange } from "@/shared/lib";
import {
  addRating,
  useCreateReview,
  useReviewFormModalStore,
  useReviewFormStore,
  AddRating,
  AddReview,
  AddPhotos,
} from "@/features/orders";
import { useReviewStore } from "@/shared/model";
import { UiButton } from "@/shared/ui/button";
import { Loading } from "@/shared/ui/state";
import { BaseModal } from "@/shared/ui/base-modal";

const { t } = useI18n();
const store = useReviewFormStore();
const review = useReviewStore();
const actions = useReviewFormModalStore();
const { user } = useUserData();
const { createReview, isPending } = useCreateReview();

clearErrorsOnChange(store.form, store.errors);
</script>

<template>
  <Loading v-if="isPending" />
  <BaseModal
    panel-class="no-scrollbar flex h-full w-full flex-col overflow-y-auto rounded-xl bg-white p-5 lg:h-fit lg:w-fit"
    @close="actions.closeReviewModal()"
  >
    <form class="flex flex-col gap-2" @submit.prevent="createReview(user)">
      <UiButton
        :name="t('common.exit')"
        type="button"
        @click="actions.closeReviewModal()"
        tone="gold"
        class="ml-auto h-fit w-fit px-10 py-2 text-start text-xs font-medium"
      />

      <div class="flex flex-col gap-2 border-b pb-4">
        <h1 class="text-2xl font-bold">{{ t("reviews.create") }}</h1>
        <span class="text-sm text-[#6B6B6B]">{{ t("reviews.writeHint") }}</span>
      </div>

      <div class="mt-4 flex flex-col gap-2 lg:gap-4">
        <AddRating :ratings="review.RATINGS" @add-rating="addRating" />
        <AddReview />
        <AddPhotos />
      </div>

      <div class="mt-4 flex justify-end">
        <UiButton type="submit" :name="t('reviews.create')" tone="wine" class="px-6 py-4 text-center" />
      </div>
    </form>
  </BaseModal>
</template>
