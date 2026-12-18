import { ref } from "vue";
import { defineStore } from "pinia";

export const useInformationItemStore = defineStore('informationItem', () => {
    const isSavedAddress = ref(false);
    const isChosenAddress = ref(false);
    const isChosenContactInfo = ref(false);

    const toggleShowContact = () => {
        isSavedAddress.value = !isSavedAddress.value;
    }

    return {
        isSavedAddress,
        isChosenAddress,
        isChosenContactInfo,
        toggleShowContact
    }
})