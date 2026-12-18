import { ref } from "vue";
import { defineStore } from "pinia";
import type { SendMessageFormType } from "@/features/send-message";

const emptyForm = (): SendMessageFormType => ({
  body: "",
});

export const useSendMessageFormStore = defineStore("sendMessageForm", () => {
    const previews = ref<string[]>([]);
    const files = ref<File[]>([]);

    const form = ref<SendMessageFormType>(emptyForm())

    const reset = () => {
        form.value = emptyForm()
    }

  return {
    previews,
    files,
    form,
    reset
  }
})