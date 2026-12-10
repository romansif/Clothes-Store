import { useMutation } from "@tanstack/vue-query";
import { handler } from "@/shared/api";
import { useRouter } from "vue-router";
import { useConversationId } from "@/entities/conversation";

export const useStartConversation = () => {
    const router = useRouter()
    const conversation = useConversationId()

    const {
        mutate: startConversation,
        isPending,
        isError
    } = useMutation({
        mutationKey: ["startConversation"],

        mutationFn: async (id: string) => {
            return await handler("/conversations", {
                method: "POST",
                body: JSON.stringify({
                    productId: id
                })
            })
        },

        onSuccess: async () => {
            await router.push(`/conversations/${conversation.value}`);
        },

        onError: async () => {

        }
    })

    return {
        startConversation,
        isPending,
        isError
    }
}