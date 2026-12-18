import { ref } from "vue";
import { defineStore } from "pinia";

export const useMessagePhotosStore = defineStore("messagePhotos", () => {
  const list = ref<{ $el: HTMLElement } | null>(null);
  const showJump = ref(false);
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
    list,
    showJump,
    messagePhotoModal,
    messageImages,
    currentIndex,
    toggleMessagePhotos,
  };
});
