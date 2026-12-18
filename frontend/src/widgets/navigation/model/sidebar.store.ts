import { ref } from "vue";
import { defineStore } from "pinia";

export const useSideBarStore = defineStore("sideBar", () => {
  const sideBar = ref(false);
  const infoSideBar = ref(false);

  const openSideBar = () => {
    sideBar.value = true;
  };

  const closeSideBar = () => {
    sideBar.value = false;
  };

  const openInfoSideBar = () => {
    infoSideBar.value = true;
  };

  const closeInfoSideBar = () => {
    infoSideBar.value = false;
  };

  return {
    sideBar,
    infoSideBar,
    openSideBar,
    closeSideBar,
    openInfoSideBar,
    closeInfoSideBar,
  };
});
