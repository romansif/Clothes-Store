import { ref } from "vue";

import { clearNfcForm } from "@/shared/ui/nfc-modal/index";

export const nfcModal = ref<boolean>(false);

export const openNfc = () => {
  nfcModal.value = true;
};

export const closeNfc = () => {
  clearNfcForm();

  nfcModal.value = false;
};
