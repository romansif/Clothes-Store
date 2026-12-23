import { ref } from "vue";
import { defineStore } from "pinia";

import type { NotificationProps } from "@/shared/ui/notification/notification.types";

export const useNotifyStore = defineStore("notify", () => {
  const notify = ref(false);
  const notifyProps = ref<NotificationProps | null>({
    variant: "login",
    state: "success",
  });

  return {
    notify,
    notifyProps,
  };
});
