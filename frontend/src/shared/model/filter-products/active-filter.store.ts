import { ref } from "vue";
import { defineStore } from "pinia";

export const useActiveFilterStore = defineStore("activeFilter", () => {
    const activeFilter = ref({ type: "ALL", value: "ALL" });
    const yearFilter = ref({ type: "ALL", value: "ALL" });
    const selectedGender = ref("ALL");

    return {
        activeFilter,
        yearFilter,
        selectedGender
    }
})