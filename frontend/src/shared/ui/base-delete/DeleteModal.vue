<script setup lang="ts">
import { useI18n } from "vue-i18n";
import {
  useConfirmDelete,
  DELETE_MODAL_MESSAGES,
  useBaseDeleteStore,
  BASE_DELETE_CLASS,
  BASE_DELETE_BLOCK,
} from "@/shared/ui/base-delete/index";
import { UiButton } from "@/shared/ui/button";
import { BaseModal } from "@/shared/ui/base-modal";

const { t } = useI18n();
const baseDelete = useBaseDeleteStore();
const { confirm, cancel } = useConfirmDelete();
</script>

<template>
  <BaseModal :panel-class="BASE_DELETE_CLASS" @close="cancel()">
    <div :class="BASE_DELETE_BLOCK">
      <h1 v-if="baseDelete.state.type" class="w-60 text-center font-medium">
        {{ t(DELETE_MODAL_MESSAGES[baseDelete.state.type]) }}
      </h1>
      <div class="flex gap-4">
        <UiButton :name="t('common.cancel')" @click="cancel" tone="danger" />
        <UiButton :name="t('common.confirm')" @click="confirm" tone="success" />
      </div>
    </div>
  </BaseModal>
</template>
