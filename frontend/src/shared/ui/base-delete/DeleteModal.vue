<template>
  <div
    @click="cancel"
    class="font-montserrat fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(0,0,0,0.5)]"
  >
    <div @click.stop class="flex h-50 w-full max-w-100 items-center justify-center rounded-md bg-white py-2 text-lg">
      <div class="flex flex-col items-center gap-8">
        <h1 v-if="state.type" class="w-60 text-center font-medium">{{ t(DELETE_MODAL_MESSAGES[state.type]) }}</h1>
        <div class="flex gap-4">
          <UiButton :name="t('common.cancel')"
                    variant="cancel"
                    @click="cancel" />
          <UiButton :name="t('common.confirm')"
                    variant="confirm"
                    @click="confirm" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useConfirmDelete, DELETE_MODAL_MESSAGES } from "@/shared/ui/base-delete/index";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n();
const { state, confirm, cancel } = useConfirmDelete();
</script>
