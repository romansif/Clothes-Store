import type { DeleteModalTypes } from "@/shared/model";
import { useBaseDeleteStore } from "@/shared/ui/base-delete/base-delete.store";

export const useConfirmDelete = () => {
  const store = useBaseDeleteStore();

  const askDelete = (type: DeleteModalTypes, onConfirm: () => void) => {
    store.state.open = true;
    store.state.onConfirm = onConfirm;
    store.state.type = type;
  };

  const confirm = () => {
    store.state.onConfirm?.();
    store.state.open = false;
  };

  const cancel = () => {
    store.state.open = false;
  };

  return {
    askDelete,
    confirm,
    cancel,
  };
};
