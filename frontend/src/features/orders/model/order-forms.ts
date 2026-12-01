import { ref } from "vue";

import type { CancelChoiceForm, CancelChoiceFormMessage } from "@/features/orders";

export const cancelChoiceForm = ref<CancelChoiceForm>({
  cancelChoice: "",
});

export const cancelChoiceMessage = ref<CancelChoiceFormMessage>({
  cancelChoice: "",
});
