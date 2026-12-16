import { ref } from "vue";

export const sideBar = ref<boolean>(false);
export const infoSideBar = ref<boolean>(false);

export const openSideBar = () => {
  sideBar.value = true;
};

export const closeSideBar = () => {
  sideBar.value = false;
};

export const openInfoSideBar = () => {
  infoSideBar.value = true;
};

export const closeInfoSideBar = () => {
  infoSideBar.value = false;
};
