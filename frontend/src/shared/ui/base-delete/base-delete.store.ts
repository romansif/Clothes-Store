import { reactive } from "vue";
import { defineStore } from "pinia";
import type { DeleteModalTypes} from "@/shared/model";

export const useBaseDeleteStore = defineStore("baseDelete", () => {
    const state = reactive({
        open: false,
        onConfirm: null as (() => void) | null,
        type: "" as DeleteModalTypes,
    });

    return {
        state
    }
})