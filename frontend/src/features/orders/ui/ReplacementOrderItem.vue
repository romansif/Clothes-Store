<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useReplaceOrderItem, useOrderModalStore } from "@/features/orders";
import { ReplacementForm } from "@/features/orders";
import { UiButton } from "@/shared/ui/button";
import { BaseModal } from "@/shared/ui/base-modal";

const { t } = useI18n();
const actions = useOrderModalStore();
const { replaceItem, isPending } = useReplaceOrderItem();
</script>

<template>
  <BaseModal
    panel-class="flex h-full w-full flex-col gap-2 bg-white p-5 md:h-fit md:w-175 md:rounded-xl"
    @close="actions.closeReplaceItem()"
  >
    <UiButton
      :name="t('common.exit')"
      @click="actions.closeReplaceItem()"
      tone="gold"
      class="ml-auto h-fit w-fit px-10 py-2 text-start text-xs font-medium"
    />
    <div class="flex flex-col gap-4 border-b pb-4">
      <h1 class="text-2xl font-bold">{{ t("profile.modal.replacement") }}</h1>
      <span class="text-sm text-[#6B6B6B]">
        {{ t("profile.modal.replacementHint") }}
      </span>
    </div>
    <ReplacementForm @submit.prevent="replaceItem" :isPending="isPending" />
  </BaseModal>
</template>
