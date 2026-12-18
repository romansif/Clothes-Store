import { ref } from "vue";
import { defineStore } from "pinia";

export const useProductStore = defineStore("productStore", () => {
  const itemPreview = ref<string[]>([]);
  const activeProductImg = ref<string>("");
  const currentIndex = ref<number | undefined>(undefined);
  const imageFiles = ref<(File | null)[]>([null, null, null, null, null]);

  return {
    itemPreview,
    activeProductImg,
    currentIndex,
    imageFiles,
  };
});
