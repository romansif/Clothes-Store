import { ref } from "vue";
import { defineStore } from "pinia";

export const useSearchProductStore = defineStore("searchProduct", () => {
  const form = ref("")

  const reset = () => {
    form.value = ""
  }

  return {
    form,
    reset
  }
})