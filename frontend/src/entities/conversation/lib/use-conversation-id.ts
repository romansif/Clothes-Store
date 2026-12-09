import { computed } from "vue";
import { useRoute } from "vue-router";

export const useConversationId = () => {
    const route = useRoute();

    return computed(() => {
        const id = route.params.id;
        return typeof id === "string" ? id : null;
    });
};