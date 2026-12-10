import { reactive } from "vue";

import type { DeleteModalTypes } from "@/shared/model";

const state = reactive({
  open: false,
  onConfirm: null as (() => void) | null,
  type: "" as DeleteModalTypes,
});

export const useConfirmDelete = () => {
  const askDelete = (type: DeleteModalTypes, onConfirm: () => void) => {
    state.open = true;
    state.onConfirm = onConfirm;
    state.type = type;
  };

  const confirm = () => {
    state.onConfirm?.();
    state.open = false;
  };

  const cancel = () => {
    state.open = false;
  };

  return {
    state,

    askDelete,
    confirm,
    cancel,
  };
};
