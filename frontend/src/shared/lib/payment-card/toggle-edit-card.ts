import { ref } from "vue";

import { useProfileModals } from "../user/profile-modal";
import { card_id } from "./use-saved-payment-data";

export const editCardModal = ref<boolean>(false);

export const openEditCard = (id: string) => {
  const { savedPaymentCard } = useProfileModals();

  editCardModal.value = true;
  savedPaymentCard.value = false;
  card_id.value = id;
};

export const closeEditCard = () => {
  const { savedPaymentCard } = useProfileModals();

  editCardModal.value = false;
  savedPaymentCard.value = true;
};
