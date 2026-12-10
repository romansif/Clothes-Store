import { avatarModal } from "@/shared/model";

import { fileInput } from "../product/product-helper";

export const toggleAvatar = () => {
  avatarModal.value = !avatarModal.value;
};

export const openSelectAvatar = () => {
  fileInput.value?.click();
};
