<template>
  <BaseModal panel-class="flex h-50 w-100 items-center justify-center rounded-md bg-white py-2 text-lg" @close="cancel()">
    <div class="flex flex-col items-center gap-8">
      <h1 v-if="baseDelete.state.type" class="w-60 text-center font-medium">
        {{ t(DELETE_MODAL_MESSAGES[baseDelete.state.type]) }}
      </h1>
      <div class="flex gap-4">
        <UiButton :name="t('common.cancel')" variant="cancel" @click="cancel" />
        <UiButton :name="t('common.confirm')" variant="confirm" @click="confirm" />
      </div>
    </div>
  </BaseModal>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useConfirmDelete, DELETE_MODAL_MESSAGES, useBaseDeleteStore } from "@/shared/ui/base-delete/index";
import { UiButton } from "@/shared/ui/button";
import { BaseModal } from "@/shared/ui/base-modal";

const { t } = useI18n();
const baseDelete = useBaseDeleteStore();
const { confirm, cancel } = useConfirmDelete();
</script>
