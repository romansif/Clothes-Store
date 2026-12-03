<template>
  <div
    class="font-montserrat fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(0,0,0,0.5)]"
    @click="closeReplaceOrder"
  >
    <div @click.stop class="flex h-fit max-h-[90vh] w-full max-w-175 flex-col gap-2 overflow-y-auto rounded-xl bg-white p-5">
      <UiButton :name="t('common.exit')" variant="exitClose" @click="closeReplaceOrder" />
      <div class="flex flex-col gap-4 border-b pb-4">
        <h1 class="text-2xl font-bold">{{ t("profile.modal.replacement") }}</h1>
        <span class="text-sm text-[#A3A3A3]">
          {{ t("profile.modal.replacementHint") }}
        </span>
      </div>
      <ReplacementForm @submit.prevent="replaceOrder" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { closeReplaceOrder, useReplaceOrder, cancelChoiceForm, cancelChoiceMessage } from "@/features/orders";
import { refClearErrorsOnChange } from "@/shared/lib";
import { ReplacementForm } from "@/features/orders";
import { UiButton } from "@/shared/ui/button";

const { t } = useI18n();
const { replaceOrder } = useReplaceOrder();

refClearErrorsOnChange(cancelChoiceForm, cancelChoiceMessage);
</script>
