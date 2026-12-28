import { ref } from "vue";
import { defineStore } from "pinia";

export const useOtpPaymentStore = defineStore("otpPayment", () => {
    const form = ref("")
    const errors = ref("")

    const reset = () => {
        form.value = ""
        errors.value = ""
    };

    const resetErrors = () => {
        errors.value = ""
    };

    return {
        form,
        errors,
        reset,
        resetErrors,
    }
})