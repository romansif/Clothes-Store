import { handler } from "@/shared/api";
import { useMutation, useQueryClient } from "@tanstack/vue-query";
import type { ComputedRef } from "vue";

export const useReadMessages = (conversationId: ComputedRef<string | null>) => {
    const queryClient = useQueryClient()

    const {
        mutate: readMessage,
        isPending,
        isError
    } = useMutation({
        mutationKey: ["readMessage"],

        mutationFn: async () => {
            return await handler(`/conversations/${conversationId.value}/read`, {
                method: "PATCH"
            })
        },

        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: ["conversations"] }),
            ]);
        },

        onError: async () => {

        }
    })

    return {
        readMessage,
        isPending,
        isError
    }
}