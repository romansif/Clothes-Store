import { computed, ref } from "vue";
import { defineStore } from "pinia";
import { refDebounced } from "@vueuse/core";
import { useSearchProductStore } from "@/shared/model";
import type { Size } from "@/shared/model";

import l from "@/assets/icons/size/l.svg";
import m from "@/assets/icons/size/m.svg";
import s from "@/assets/icons/size/s.svg";
import xl from "@/assets/icons/size/xl.svg";
import xs from "@/assets/icons/size/xs.svg";
import xxl from "@/assets/icons/size/xxl.svg";

export const useProductStore = defineStore("productStore", () => {
  const searchStore = useSearchProductStore()

  const itemPreview = ref<string[]>([]);
  const activeProductImg = ref<string>("");
  const currentFile = ref<number | null>(null);
  const fileInput = ref<HTMLInputElement | null>(null);
  const imageFiles = ref<(File | null)[]>([null, null, null, null, null]);

  const SIZES = ref<Size[]>([
    { isActive: false, name: "XS", url: xs, class: "border-2 border-[#A3A3A3]" },
    { isActive: false, name: "S", url: s, class: "border-2 border-[#A3A3A3]" },
    { isActive: false, name: "M", url: m, class: "border-2 border-[#A3A3A3]" },
    { isActive: false, name: "L", url: l, class: "border-2 border-[#A3A3A3]" },
    { isActive: false, name: "XL", url: xl, class: "border-2 border-[#A3A3A3]" },
    { isActive: false, name: "XXL", url: xxl, class: "border-2 border-[#A3A3A3]" },
  ]);

  const search = computed(() => searchStore.form);
  const debouncedSearch = refDebounced(search, 700);

  const activeSearch = computed(() => (search.value.trim() ? debouncedSearch.value.trim() : ""));


  return {
    itemPreview,
    activeProductImg,
    currentFile,
    fileInput,
    imageFiles,
    SIZES,
    activeSearch
  }
})