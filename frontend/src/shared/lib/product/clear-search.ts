import { searchProductForm } from "@/shared/model";

export const clearSearchProductForm = () => {
  searchProductForm.value.search = "";
};
