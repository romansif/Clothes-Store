import { ref } from "vue";
import { defineStore } from "pinia";

export const useProductDescriptionStore = defineStore("productDescription", () => {
  const fullDescription = ref<boolean>(false);

  const toggleReadMore = () => {
    fullDescription.value = !fullDescription.value;
  };

  return {
    fullDescription,
    toggleReadMore,
  };
});
