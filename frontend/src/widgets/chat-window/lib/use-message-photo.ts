import { computed } from "vue";
import { useMessagePhotosStore } from "@/widgets/chat-window";

export const changeMessagePhoto = (type: "next" | "prev" | "select", index?: number) => {
    const store = useMessagePhotosStore()

    const total = store.messageImages.length;
    if (!total) return;

    if (type === "select" && index !== undefined) store.currentIndex = index;
    if (type === "next") store.currentIndex = (store.currentIndex + 1) % total;
    if (type === "prev") store.currentIndex = (store.currentIndex - 1 + total) % total;
};

export const useMessagePhotos = () => {
    const store = useMessagePhotosStore()

    const messageAngel = () => {
        if (!store.messageImages) {
            throw new Error("Product not found");
        }

        if (store.messageImages && store.messageImages.length > 0) {
            return store.messageImages.slice(0).map((img) => `${import.meta.env.VITE_SERVER_URL}/${img}`);
        }
        return [];
    };

    const images = computed(() => messageAngel());

    const thumbnails = computed(() => images.value.map((src, index) => ({ src, index, number: index + 1 })));

    return {
        images,
        thumbnails,
    };
};