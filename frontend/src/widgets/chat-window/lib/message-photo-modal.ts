import { computed, ref } from "vue";

export const messagePhotoModal = ref<boolean>(false)
export const messageImages = ref<string[]>([]);
export const currentIndex = ref<number>(0);

export const toggleMessagePhotos = (images: string[] | undefined, index: number) => {
    messagePhotoModal.value = !messagePhotoModal.value;

    if (!images) return;
    messageImages.value = images;
    currentIndex.value = index;
};

export const changeMessagePhoto = (type: "next" | "prev" | "select", index?: number) => {
    const total = messageImages.value.length;
    if (!total) return;

    if (type === "select" && index !== undefined) currentIndex.value = index;
    if (type === "next") currentIndex.value = (currentIndex.value + 1) % total;
    if (type === "prev") currentIndex.value = (currentIndex.value - 1 + total) % total;
};

export const useMessagePhotos = () => {
    const messageAngel = () => {
        if (!messageImages.value) {
            throw new Error("Product not found");
        }

        if (messageImages.value && messageImages.value.length > 0) {
            return messageImages.value.slice(0).map((img) => `${import.meta.env.VITE_SERVER_URL}/${img}`);
        }
        return [];
    };

    const images = computed(() => messageAngel());

    const thumbnails = computed(() =>
        images.value.map((src, index) => ({ src, index, number: index + 1 })),
    );

    return {
        images,
        thumbnails
    };
};