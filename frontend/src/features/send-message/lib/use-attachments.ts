import { onBeforeUnmount } from "vue";

import { useSendMessageFormStore } from "@/features/send-message";

export const MAX_PHOTOS = 100;

export const useAttachments = () => {
  const store = useSendMessageFormStore()

  const openImageFiles = () => store.fileInput?.click();

  const onSelected = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const picked = Array.from(input.files ?? []).slice(0, MAX_PHOTOS - store.files.length);

    for (const file of picked) {
      store.files.push(file);
      store.previews.push(URL.createObjectURL(file));
    }
    input.value = "";
  };

  const remove = (index: number) => {
    URL.revokeObjectURL(store.previews[index]!);
    store.files.splice(index, 1);
    store.previews.splice(index, 1);
  };

  const reset = () => {
    store.previews.forEach((url) => URL.revokeObjectURL(url));
    store.files = [];
    store.previews = [];
  };

  onBeforeUnmount(reset);

  return {
    openImageFiles,
    onSelected,
    remove,
    reset,
  };
};
