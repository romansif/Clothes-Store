import { ref } from "vue";
import { defineStore } from "pinia";

import { useProfileModalStore } from "@/shared/model";

export const useAddressEditStore = defineStore("addressEdit", () => {
  const store = useProfileModalStore();

  const address_id = ref("");
  const editAddressModal = ref(false);

  const openEditAddress = (id: string) => {
    editAddressModal.value = true;
    store.savedAddresses = false;
    address_id.value = id;
  };

  const closeEditAddress = () => {
    editAddressModal.value = false;
    store.savedAddresses = true;
  };

  return {
    address_id,
    editAddressModal,
    openEditAddress,
    closeEditAddress,
  };
});
