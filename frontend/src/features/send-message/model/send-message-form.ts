import { ref } from "vue";

import type { SendMessageFormType } from "@/features/send-message";

export const sendMessageForm = ref<SendMessageFormType>({
    message: ""
})