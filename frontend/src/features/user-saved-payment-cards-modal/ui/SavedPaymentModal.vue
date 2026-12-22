<template>
  <div>
    <div
      class="font-montserrat fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
      @click="store.toggleSavedPaymentCard()"
    >
      <div @click.stop class="flex h-full w-full flex-col bg-white p-5 lg:h-fit lg:w-225 lg:rounded-xl">
        <UiButton :name="t('common.exit')" variant="exitClose" @click="store.toggleSavedPaymentCard()" />
        <div class="flex flex-col gap-2 border-b py-4">
          <h1 class="text-2xl font-bold">{{ t("profile.modal.cards") }}</h1>
          <div class="flex">
            <span class="text-sm text-[#A3A3A3]">
              {{ t("profile.modal.cardsHint") }}
            </span>
          </div>
        </div>
        <Transition name="view" mode="out-in">
          <div>
            <Loader v-if="isLoading" variant="payments" />
            <ErrorState v-else-if="isError" variant="payments" :loading="isFetching" @reload="refetch()" />
            <div v-else-if="userPaymentCards.length" class="flex w-full flex-col">
              <PaymentsList />
            </div>
            <EmptyState v-else variant="payments" :loading="isFetching" @reload="refetch()" />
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
import { useBaseDeleteStore } from "@/shared/ui/base-delete";
import { useProfileModalStore } from "@/shared/model";
import { useSavedPaymentsData } from "@/shared/lib";
import { UiButton } from "@/shared/ui/button";
import { DeleteModal } from "@/shared/ui/base-delete";
import { PaymentsList } from "@/features/user-saved-payment-cards-modal";
import { EmptyState, ErrorState, Loader } from "@/shared/ui/state";

const { t } = useI18n();
const store = useProfileModalStore();
const baseDelete = useBaseDeleteStore();
const { userPaymentCards, isLoading, isFetching, isError, refetch } = useSavedPaymentsData();
</script>
