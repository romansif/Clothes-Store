import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";
import type {OrderProps} from "@/entities/order";

export const useOrderPages = (route: RouteLocationNormalizedLoaded) => {
    const isOrders = computed(() => route.name === 'orders')
    const isActiveOrders = computed(() => route.name === 'orders.active')

    const haveReplacedOrDelivered = (orders: OrderProps[]) => {
        return computed(() => orders.some(o => o.status === "Cancelled" || o.status === "Delivered"))
    }

    return {
        isOrders,
        isActiveOrders,
        haveReplacedOrDelivered
    }
}