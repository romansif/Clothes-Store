<template>
  <TransitionGroup name="list" tag="ul" class="no-scrollbar grid h-92.5 grid-cols-1 overflow-y-auto sm:grid-cols-2 pb-4">
    <PaymentItem
      v-for="payment in userPaymentCards"
      :key="payment.id"
      :payment="payment"
      @delete-payment="onDelete"
      @update-card="openEditCard"
    />
  </TransitionGroup>
</template>

<script setup lang="ts">
import { useConfirmDelete } from "@/shared/ui/base-delete";
import { useSavedPaymentsData, openEditCard } from "@/shared/lib";
import { PaymentItem } from "@/entities/user-payment";
import { useDeletePayment } from "@/features/user-saved-payment-cards-modal";

const { userPaymentCards } = useSavedPaymentsData();
const { askDelete } = useConfirmDelete();
const { deletePaymentCard } = useDeletePayment()

const onDelete = (payment_id: string) => {
  askDelete('DELETE_SAVED_CARD', () => deletePaymentCard(payment_id))
}
</script>
