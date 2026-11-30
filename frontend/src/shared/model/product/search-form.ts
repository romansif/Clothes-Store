import { ref } from "vue";

import { type SearchForm } from "@/shared/model";

export const searchProductForm = ref<SearchForm>({
  search: "",
});
