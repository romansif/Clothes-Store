import { ref } from "vue";
import type { NfcForm, NfcFormErrorMessages } from "@/shared/ui/nfc-modal/nfc-form.types";

export const nfcForm = ref<NfcForm>({
    name: "",
    email: "",
    message: ""
})

export const nfcFormErrorMessages = ref<NfcFormErrorMessages>({
    name: "",
    email: "",
    message: ""
})