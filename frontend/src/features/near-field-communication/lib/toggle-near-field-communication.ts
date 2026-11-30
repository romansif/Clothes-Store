import { ref } from "vue";

export const nearFieldCommunicationModal = ref<boolean>(false)

export const toggleNearFieldCommunication = () => {
    nearFieldCommunicationModal.value = !nearFieldCommunicationModal.value
}