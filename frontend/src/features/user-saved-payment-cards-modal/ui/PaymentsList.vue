<script setup lang="ts">
import { useConfirmDelete } from "@/shared/ui/base-delete";
import { useSavedPaymentsData, usePaymentEditStore } from "@/shared/lib";
import { PaymentItem } from "@/entities/user-payment";
import { useDeletePayment } from "@/features/user-saved-payment-cards-modal";

const paymentModal = usePaymentEditStore();
const { userPaymentCards } = useSavedPaymentsData();
const { askDelete } = useConfirmDelete();
const { deletePaymentCard } = useDeletePayment();

const onDelete = (payment_id: string) => {
  askDelete("DELETE_SAVED_CARD", () => deletePaymentCard(payment_id));
};
</script>

<template>
  <TransitionGroup name="list" tag="ul" class="no-scrollbar grid gap-4 h-92.5 overflow-y-auto pb-4 sm:grid-cols-2">
    <PaymentItem
      v-for="payment in userPaymentCards"
      :key="payment.id"
      :payment="payment"
      @delete-payment="onDelete"
      @update-card="paymentModal.openEditCard"
    />
  </TransitionGroup>
</template>
