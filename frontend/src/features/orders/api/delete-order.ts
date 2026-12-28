import { handler } from "@/shared/api";
import { useMutation } from "@tanstack/vue-query";
import {useAuthStore} from "@/shared/model";
import {computed} from "vue";
import {useBaseModals} from "@/shared/ui/notification";

export const useDeleteOrder = () => {
    const { openNotify } = useBaseModals()

    const {
        mutate: deleteOrder,
        isPending,
        isError
    } = useMutation({
        mutationKey: ["deleteOrder"],
        mutationFn: async (order_id: string) => {
            return await handler(`orders/${order_id }`, {
                method: "DELETE"
            })
        },

        onSuccess: async () => {
            await openNotify({ variant: "delete-order", state: "success" })
        },

        onError: async () => {
            await openNotify({ variant: "delete-order", state: "error" })
        }
    })

    return {
        deleteOrder,
        isPending,
        isError
    }
}


export const useDeleteOrders = () => {
    const auth = useAuthStore()
    const { openNotify } = useBaseModals()

    const {
        mutate: deleteOrders,
        isPending,
        isError
    } = useMutation({
        mutationKey: ["deleteOrders"],
        mutationFn: async () => {
            const userId = computed(() => auth.userId)

            return await handler(`/orders/user/${userId.value}`, {
                method: "DELETE"
            })
        },

        onSuccess: async () => {
            await openNotify({ variant: "delete-orders", state: "success" })
        },

        onError: async () => {
            await openNotify({ variant: "delete-orders", state: "error" })
        }
    })

    return {
        deleteOrders,
        isPending,
        isError
    }
}