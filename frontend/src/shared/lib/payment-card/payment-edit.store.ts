import { ref } from "vue";
import { defineStore } from "pinia";

import { useProfileModalStore } from "@/shared/model";

export const usePaymentEditStore = defineStore("paymentEdit", () => {
  const store = useProfileModalStore();

  const card_id = ref("");
  const editCardModal = ref(false);

  const openEditCard = (id: string) => {
    editCardModal.value = true;
    store.savedPaymentCard = false;
    card_id.value = id;
  };

  const closeEditCard = () => {
    editCardModal.value = false;
    store.savedPaymentCard = true;
  };

  return {
    card_id,
    editCardModal,
    openEditCard,
    closeEditCard,
  };
});
