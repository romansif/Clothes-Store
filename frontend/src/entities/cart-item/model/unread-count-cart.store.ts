import { ref } from "vue";
import { defineStore } from "pinia";

export const useUnreadCountCartStore = defineStore("unreadCountCart", () => {
  const unreadCount = ref(0);

  const increment = () => {
    unreadCount.value++;
  };

  const reset = () => {
    unreadCount.value = 0;
  };

  return {
    unreadCount,
    increment,
    reset,
  };
});
