import { computed } from "vue";

import { messageBodyVariant, messageSide } from "@/entities/message";
import type { MessageProps } from "@/entities/message";
import { useUserData } from "@/shared/lib";

export const useMessage = (props: MessageProps) => {
  const { user } = useUserData();

  const isMine = computed(() => props.senderId === user.value?.id);
  const side = computed(() => (isMine.value ? messageSide.mine : messageSide.other));
  const variant = computed(() => (isMine.value ? messageBodyVariant.mine : messageBodyVariant.other));

  const messageImages = (image: string) => `${import.meta.env.VITE_SUPABSE_STORAGE}/${image}`;

  return {
    isMine,
    side,
    variant,
    messageImages,
  };
};
