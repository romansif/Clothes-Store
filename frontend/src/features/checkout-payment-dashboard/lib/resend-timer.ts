import { computed, type MaybeRefOrGetter, toValue } from "vue";
import { useNow } from "@vueuse/core";

export const useResendTimer = (resendAt: MaybeRefOrGetter<string | undefined>) => {
    const now = useNow({ interval: 1000 })

    const secondLeft = computed(() => {
        const at = toValue(resendAt)
        if(!at) return 0
        return Math.max(0, Math.ceil((new Date(at).getTime() - now.value.getTime()) / 1000))
    })

    return {
        secondLeft
    }
}