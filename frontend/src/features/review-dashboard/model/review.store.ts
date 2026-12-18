import { ref } from "vue";
import { defineStore } from "pinia";
import { type ImageItem, useReviewStore } from "@/shared/model";

export const useReviewDashboardStore = defineStore("reviewDashboard", () => {
    const store = useReviewStore()

    const reviewFilter = ref("ALL");
    const reviewModal = ref(false);
    const reviewImages = ref<ImageItem[]>([]);
    const currentIndex = ref(0);
    const reviewsFilter = ref(false);

    const openFilterReviews = () => {
        reviewsFilter.value = true;
    };

    const closeFilterReviews = () => {
        reviewsFilter.value = false;
    };

    const toggleReviewPhotos = (images: ImageItem[] | undefined, index: number) => {
        reviewModal.value = !reviewModal.value;

        if (!images) return;
        reviewImages.value = images;
        currentIndex.value = index;
    };

    const changeReviewPhoto = (type: "next" | "prev" | "select", images: ImageItem[] | undefined, index: number) => {
        if (!images?.length) return;

        if (type === "select") {
            currentIndex.value = index;
            return;
        }

        if (type === "next") currentIndex.value = (index + 1) % images.length;
        if (type === "prev") currentIndex.value = (index - 1 + images.length) % images.length;
    };

    const loadFiveReviews = () => {
        store.visibleReviewsCount += 4;
    };

    const closeFiveReviews = () => {
        store.visibleReviewsCount -= 4;
    };

    return {
        reviewFilter,
        reviewImages,
        reviewModal,
        reviewsFilter,
        currentIndex,
        openFilterReviews,
        closeFilterReviews,
        toggleReviewPhotos,
        changeReviewPhoto,
        loadFiveReviews,
        closeFiveReviews
    }
})