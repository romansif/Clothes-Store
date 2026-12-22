<template>
  <div>
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)] font-montserrat" @click="addressModal.closeEditAddress()">
      <div @click.stop class="flex h-full w-full flex-col bg-white p-5 lg:h-fit lg:w-225 lg:rounded-xl">
        <UiButton :name="t('common.exit')" variant="exitClose" @click="addressModal.closeEditAddress()" />
        <div class="flex flex-col gap-2 border-b py-4">
          <h1 class="text-2xl font-bold">{{ t("profile.modal.editAddress") }}</h1>
          <div class="flex">
            <span class="text-sm text-[#6B6B6B]">
              {{ t("profile.modal.editAddressHint") }}
            </span>
          </div>
        </div>
        <EditAddressForm />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useAddressEditStore } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";
import { EditAddressForm } from "@/features/edit-saved-address";

const { t } = useI18n();
const addressModal = useAddressEditStore();
</script>
