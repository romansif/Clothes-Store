import { ref } from "vue";

export const sideBar = ref<boolean>(false)

export const openSideBar = () => {
    sideBar.value = true
}

export const closeSideBar = () => {
    sideBar.value = false
}