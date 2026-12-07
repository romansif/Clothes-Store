import { ref } from "vue";

import { address_id } from "@/shared/lib";
import { useProfileModals } from "@/shared/lib";

export const editAddressModal = ref<boolean>(false);

export const openEditAddress = (id: string) => {
  const { savedAddresses } = useProfileModals();

  editAddressModal.value = true;
  savedAddresses.value = false;
  address_id.value = id;
};

export const closeEditAddress = () => {
  const { savedAddresses } = useProfileModals();
  editAddressModal.value = false;
  savedAddresses.value = true;
};
