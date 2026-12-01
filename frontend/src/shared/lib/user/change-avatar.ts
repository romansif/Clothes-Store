import { avatarModal } from "@/shared/model";
import { fileInput } from "@/shared/lib";

export const toggleAvatar = () => {
  avatarModal.value = !avatarModal.value;
};

export const openSelectAvatar = () => {
  fileInput.value?.click();
};
