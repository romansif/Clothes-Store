import { ref } from "vue";
import { defineStore } from "pinia";
import { type PaymentMethods, usePaymentFormStore } from "@/entities/checkout-payment-form";


export const usePaymentItemStore = defineStore("paymentItem", () => {
    const store = usePaymentFormStore()

    const isDebitCard = ref(false);
    const isSavedPayment = ref(false);
    const isChosenPayment = ref(false);

    const openCardForm = (method: PaymentMethods) => {
        isDebitCard.value = true;
        store.form.paymentMethod = method;
        store.errors.paymentMethod = "";
    };

    const closeCardForm = (method: PaymentMethods) => {
        isDebitCard.value = false;
        store.form.paymentMethod = method;
    };

    const toggleShowPayment = () => {
        isSavedPayment.value = !isSavedPayment.value;
    };

    return {
        isDebitCard,
        isSavedPayment,
        isChosenPayment,

        openCardForm,
        closeCardForm,
        toggleShowPayment
    }
})