import { useQuery } from "@tanstack/vue-query";
import { computed } from "vue";
import { getConversations } from "@/widgets/conversation";

export const useConversationsData = () => {
    const {
        data: conversations,
        isLoading,
        isFetching,
        isError,
        refetch,
    } = useQuery({
        queryKey: ["conversations"],

        queryFn: () => getConversations(),
    });

    return {
        conversations: computed(() => conversations.value ?? []),
        isLoading,
        isFetching,
        isError,
        refetch,
    };
}