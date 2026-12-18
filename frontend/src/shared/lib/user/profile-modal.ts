import { ref } from "vue";
import { defineStore } from "pinia";
import { useProductStore } from "@/shared/model";
import { useUpdateUserFormStore } from "@/shared/model";

export const useProfileModalStore = defineStore("profileModal", () => {
  const store = useProductStore()
  const form = useUpdateUserFormStore()

  const avatarModal = ref(false);
  const savedAddresses = ref(false);
  const savedPaymentCard = ref(false);
  const confidentialityData = ref(false);

  const toggleSavedAddresses = () => {
    savedAddresses.value = !savedAddresses.value;
  };

  const toggleSavedPaymentCard = () => {
    savedPaymentCard.value = !savedPaymentCard.value;
  };

  const toggleConfidentialityData = () => {
    confidentialityData.value = !confidentialityData.value;
    form.reset();
  };

  const toggleAvatar = () => {
    avatarModal.value = !avatarModal.value;
  };

  const openSelectAvatar = () => {
    store.fileInput?.click();
  };

  return {
    avatarModal,
    savedAddresses,
    savedPaymentCard,
    confidentialityData,
    toggleSavedAddresses,
    toggleSavedPaymentCard,
    toggleConfidentialityData,
    toggleAvatar,
    openSelectAvatar
  }
})
