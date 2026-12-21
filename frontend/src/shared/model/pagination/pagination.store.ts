import { ref } from "vue";
import { defineStore } from "pinia";

export const usePaginationStore = defineStore("pagination", () => {
    const page = ref(1);
    const direction = ref<"next" | "prev">("next");
    const LIMIT = 12

    const setPage = (n: number | string) => {
        if(typeof(n) === "number"){
            direction.value = n > page.value ? "next" : "prev";
            page.value = n;
        } else return
    };

    const prevPage = () => {
        direction.value = "prev";
        page.value--;
    };

    const nextPage = () => {
        direction.value = "next";
        page.value++;
    }

    const reset = () => {
        page.value = 1;
        direction.value = "next";
    };

    return {
        page,
        direction,
        setPage,
        prevPage,
        nextPage,
        reset,
        LIMIT
    };
})