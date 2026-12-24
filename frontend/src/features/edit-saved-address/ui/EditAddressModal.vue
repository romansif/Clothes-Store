<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useAddressEditStore } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";
import { EditAddressForm } from "@/features/edit-saved-address";
import { BaseModal } from "@/shared/ui/base-modal";

const { t } = useI18n();
const addressModal = useAddressEditStore();
</script>

<template>
  <BaseModal
    panel-class="flex h-full w-full flex-col bg-white p-5 lg:h-fit lg:w-225 lg:rounded-xl"
    @close="addressModal.closeEditAddress()"
  >
    <UiButton
      :name="t('common.exit')"
      @click="addressModal.closeEditAddress()"
      tone="gold"
      class="ml-auto h-fit w-fit px-10 py-2 text-start text-xs font-medium"
    />
    <div class="flex flex-col gap-2 border-b py-4">
      <h1 class="text-2xl font-bold">{{ t("profile.modal.editAddress") }}</h1>
      <div class="flex">
        <span class="text-sm text-[#6B6B6B]">
          {{ t("profile.modal.editAddressHint") }}
        </span>
      </div>
    </div>
    <EditAddressForm />
  </BaseModal>
</template>
