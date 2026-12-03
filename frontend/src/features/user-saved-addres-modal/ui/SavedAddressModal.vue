<template>
  <div>
    <div
      class="font-raleway fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(0,0,0,0.5)]"
      @click="toggleSavedAddresses"
    >
      <div @click.stop class="flex h-150 max-h-[90vh] w-full max-w-222.5 flex-col rounded-xl bg-white p-5">
        <UiButton :name="t('common.exit')" variant="exitClose" @click="toggleSavedAddresses" />
        <div class="flex flex-col gap-2 border-b py-4">
          <h1 class="text-2xl font-bold">{{ t("profile.modal.addresses") }}</h1>
          <div class="flex">
            <span class="text-sm text-[#A3A3A3]">
              {{ t("profile.modal.addressesHint") }}
            </span>
          </div>
        </div>
        <Transition name="view" mode="out-in">
          <div>
            <Loader v-if="isLoading" variant="addresses" />
            <ErrorState v-else-if="isError" variant="addresses" :loading="isFetching" @reload="refetch()" />
            <div v-else-if="userAddresses.length" class="flex w-full flex-col">
              <AddressesList />
            </div>
            <EmptyState v-else variant="addresses" :loading="isFetching" @reload="refetch()" />
          </div>
        </Transition>
      </div>
    </div>
    <Transition name="modal">
      <DeleteModal v-if="state.open" />
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useProfileModals } from "@/shared/lib";
import { useSavedAddressesData } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";
import { DeleteModal, useConfirmDelete } from "@/shared/ui/base-delete";
import { AddressesList } from "@/features/user-saved-addres-modal";
import { EmptyState, ErrorState, Loader } from "@/shared/ui/state";

const { t } = useI18n();
const { state } = useConfirmDelete();
const { toggleSavedAddresses } = useProfileModals();
const { userAddresses, isLoading, isFetching, isError, refetch } = useSavedAddressesData();
</script>
