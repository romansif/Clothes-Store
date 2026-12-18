import { ref } from "vue";
import { defineStore } from "pinia";

export const useSlideStore = defineStore("activeSlide", () => {
   const activeSlide = ref(0);

   return {
       activeSlide
   }
})