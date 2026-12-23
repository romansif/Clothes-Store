import { toValue, type MaybeRefOrGetter } from "vue";

import { useUserData } from "@/shared/lib";

export const userAvatar = (source?: MaybeRefOrGetter<string | null | undefined>) => {
  const { user } = useUserData();

  const avatar = () => {
    const avatarUrl = source === undefined ? user.value?.avatarUrl : toValue(source);

    if (!avatarUrl) return "@/assets/icons/profile/default-avatar.webp";

    if (avatarUrl.startsWith("http://") || avatarUrl.startsWith("https://")) return avatarUrl;

    return `${import.meta.env.VITE_SUPABSE_STORAGE}/${avatarUrl}`;
  };

  return { avatar };
};
