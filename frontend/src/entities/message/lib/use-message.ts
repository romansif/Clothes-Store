import { computed } from "vue";
import { useUserData } from "@/shared/lib";
import { messageBodyVariant, messageSide } from "@/entities/message";
import type { MessageProps } from "@/entities/message"

export const useMessage = (props: MessageProps) => {
    const { user } = useUserData();

    const isMine = computed(() => props.senderId === user.value?.id);
    const side = computed(() => (isMine.value ? messageSide.mine : messageSide.other));
    const variant = computed(() => (isMine.value ? messageBodyVariant.mine : messageBodyVariant.other));

    const messageImages = (image: string) => `${import.meta.env.VITE_SERVER_URL}/${image}`;

    return {
        isMine,
        side,
        variant,
        messageImages
    }
}