import { ref } from "vue";
import { defineStore } from "pinia";

export const useMessagePhotosStore = defineStore("messagePhotos", () => {
  const messagePhotoModal = ref(false);
  const messageImages = ref<string[]>([]);
  const currentIndex = ref(0);

  const toggleMessagePhotos = (images: string[] | undefined, index: number) => {
    messagePhotoModal.value = !messagePhotoModal.value;

    if (!images) return;
    messageImages.value = images;
    currentIndex.value = index;
  };

  return {
    messagePhotoModal,
    messageImages,
    currentIndex,
    toggleMessagePhotos
  }
})
