import { ref } from "vue";
import { defineStore } from "pinia";

export const useActiveFilterStore = defineStore("activeFilter", () => {
  const activeFilter = ref({ type: "ALL", value: "ALL" });

  return {
    activeFilter,
  };
});
