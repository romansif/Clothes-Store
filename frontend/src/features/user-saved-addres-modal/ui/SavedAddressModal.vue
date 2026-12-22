<template>
  <div>
    <div
      class="font-montserrat fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
      @click="store.toggleSavedAddresses()"
    >
      <div @click.stop class="flex h-full w-full flex-col bg-white p-5 lg:h-fit lg:w-225 lg:rounded-xl">
        <UiButton :name="t('common.exit')" variant="exitClose" @click="store.toggleSavedAddresses()" />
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
      <DeleteModal v-if="baseDelete.state.open" />
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useProfileModalStore } from "@/shared/model";
import { useSavedAddressesData } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";
import { DeleteModal, useBaseDeleteStore } from "@/shared/ui/base-delete";
import { AddressesList } from "@/features/user-saved-addres-modal";
import { EmptyState, ErrorState, Loader } from "@/shared/ui/state";

const { t } = useI18n();
const store = useProfileModalStore();
const baseDelete = useBaseDeleteStore();
const { userAddresses, isLoading, isFetching, isError, refetch } = useSavedAddressesData();
</script>
