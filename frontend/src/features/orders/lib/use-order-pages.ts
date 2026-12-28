import { computed } from "vue";
import type { RouteLocationNormalizedLoaded } from "vue-router";

export const useOrderPages = (route: RouteLocationNormalizedLoaded) => {
    const isOrders = computed(() => route.name === 'orders')
    const isActiveOrders = computed(() => route.name === 'orders.active')

    return {
        isOrders,
        isActiveOrders
    }
}