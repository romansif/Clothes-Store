import { ref } from "vue";
import { defineStore } from "pinia";

import { useNfcFormStore } from "@/entities/nfc-modal";

export const useNfcModalStore = defineStore("nfcModal", () => {
  const store = useNfcFormStore();

  const nfcModal = ref(false);

  const openNfc = () => {
    nfcModal.value = true;
  };

  const closeNfc = () => {
    store.reset();

    nfcModal.value = false;
  };

  return {
    nfcModal,
    openNfc,
    closeNfc,
  };
});
