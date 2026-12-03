import { nfcForm, nfcFormErrorMessages } from "@/shared/ui/nfc-modal/nfc-form";

export const clearNfcForm = () => {
    nfcForm.value.name = ""
    nfcForm.value.email = ""
    nfcForm.value.message = ""

    nfcFormErrorMessages.value.name = ""
    nfcFormErrorMessages.value.email = ""
    nfcFormErrorMessages.value.message = ""
}

export const clearNfcFormMessages = () => {
    nfcFormErrorMessages.value.name = ""
    nfcFormErrorMessages.value.email = ""
    nfcFormErrorMessages.value.message = ""
}