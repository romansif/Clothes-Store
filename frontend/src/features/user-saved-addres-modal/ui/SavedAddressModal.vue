<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useProfileModalStore } from "@/shared/model";
import { useSavedAddressesData } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";
import { DeleteModal, useBaseDeleteStore } from "@/shared/ui/base-delete";
import { AddressesList } from "@/features/user-saved-addres-modal";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { BaseModal } from "@/shared/ui/base-modal";
import { AddressItemSkeleton } from "@/entities/user-address";

const { t } = useI18n();
const store = useProfileModalStore();
const baseDelete = useBaseDeleteStore();
const { userAddresses, isLoading, isFetching, isError, refetch } = useSavedAddressesData();
</script>

<template>
  <BaseModal panel-class="flex h-full w-full flex-col bg-white p-5 lg:h-fit lg:w-225 lg:rounded-xl" @close="store.toggleSavedAddresses()">
    <UiButton
      :name="t('common.exit')"
      @click="store.toggleSavedAddresses()"
      tone="gold"
      class="ml-auto h-fit w-fit px-10 py-2 text-start text-xs font-medium"
    />
    <div class="flex flex-col gap-2 border-b py-4">
      <h1 class="text-2xl font-bold">{{ t("profile.modal.addresses") }}</h1>
      <div class="flex">
        <span class="text-sm text-[#6B6B6B]">
          {{ t("profile.modal.addressesHint") }}
        </span>
      </div>
    </div>
    <Transition name="view" mode="out-in">
      <div>
        <ul v-if="isLoading" class="no-scrollbar grid gap-4 h-92.5 overflow-y-auto pb-4 sm:grid-cols-2">
          <AddressItemSkeleton v-for="i in 6" :key="i" />
        </ul>
        <ErrorState v-else-if="isError" variant="addresses" :loading="isFetching" @reload="refetch()" />
        <div v-else-if="userAddresses.length" class="flex w-full flex-col">
          <AddressesList />
        </div>
        <EmptyState v-else variant="addresses" :loading="isFetching" @reload="refetch()" />
      </div>
    </Transition>
    <Transition name="modal">
      <DeleteModal v-if="baseDelete.state.open" />
    </Transition>
  </BaseModal>
</template>
