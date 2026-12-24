import { ref } from "vue";
import { defineStore } from "pinia";

export const useSearchConversationStore = defineStore("searchConversation", () => {
    const search = ref("")

    const reset = () => {
        search.value = ""
    }

    return {
        search,
        reset
    }
})