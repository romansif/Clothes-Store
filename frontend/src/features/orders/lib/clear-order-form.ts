import { cancelChoiceForm, cancelChoiceMessage } from "@/features/orders";

export const clearReplaceForm = () => {
  cancelChoiceForm.value.cancelChoice = "";
  cancelChoiceMessage.value.cancelChoice = "";
};
