import { useUserData } from "@/shared/lib";

export const userAvatar = () => {
  const { user } = useUserData();

  const avatar = () => {
    if (!user.value) {
      return "@/assets/icons/nav/default-avatar.webp";
    }

    if (user.value.avatarUrl.startsWith("http://") || user.value.avatarUrl.startsWith("https://")) {
      return user.value.avatarUrl;
    }

    return `${import.meta.env.ViTE_BASE_URL}/${user.value.avatarUrl}`;
  };

  return {
    avatar,
  };
};
