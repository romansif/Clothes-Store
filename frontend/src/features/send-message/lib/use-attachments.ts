import { onBeforeUnmount } from "vue";
import { files, previews, fileInput } from "@/features/send-message";

export const MAX_PHOTOS = 100;

export const useAttachments = () => {
    const openImageFiles = () => fileInput.value?.click();

    const onSelected = (event: Event) => {
        const input = event.target as HTMLInputElement;
        const picked = Array.from(input.files ?? []).slice(0, MAX_PHOTOS - files.value.length);

        for (const file of picked) {
            files.value.push(file);
            previews.value.push(URL.createObjectURL(file));
        }
        input.value = "";
    };

    const remove = (index: number) => {
        URL.revokeObjectURL(previews.value[index]!);
        files.value.splice(index, 1);
        previews.value.splice(index, 1);
    };

    const reset = () => {
        previews.value.forEach((url) => URL.revokeObjectURL(url));
        files.value = [];
        previews.value = [];
    };

    onBeforeUnmount(reset);

    return {
        files,
        previews,
        fileInput,
        openImageFiles,
        onSelected,
        remove,
        reset };
};