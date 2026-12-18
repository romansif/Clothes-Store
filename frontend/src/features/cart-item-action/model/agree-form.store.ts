import { ref } from "vue";
import { defineStore } from "pinia";
import type { AgreeFormError, AgreeFormErrorMessage } from "@/features/cart-item-action";

const emptyForm = (): AgreeFormError => ({
    agree: false,
    agreeMessage: false,
});

const emptyErrors = (): AgreeFormErrorMessage => ({
    agree: "",
});

export const useAgreeFormStore = defineStore("agreeForm", () => {
    const form = ref<AgreeFormError>(emptyForm())
    const errors = ref<AgreeFormErrorMessage>(emptyErrors())

    const reset = () => {
        form.value = emptyForm()
        errors.value = emptyErrors()
    }

    const resetErrors = () => {
        errors.value = emptyErrors()
    }

    return {
        form,
        errors,
        reset,
        resetErrors
    }
})