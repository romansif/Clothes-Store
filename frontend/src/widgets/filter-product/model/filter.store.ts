import { ref } from "vue";
import { defineStore } from "pinia";

export const useFilterStore = defineStore("filter", () => {
  const filterAside = ref(false);
  const showAvailability = ref(false);
  const showGender = ref(false);
  const showColor = ref(false);
  const showCategory = ref(false);
  const showPrice = ref(false);

  const openFilterAside = () => {
    filterAside.value = true;
  };

  const closeFilterAside = () => {
    filterAside.value = false;
  };

  const toggleAvailabilityFilter = () => {
    showAvailability.value = !showAvailability.value;
  };

  const toggleGenderFilter = () => {
    showGender.value = !showGender.value;
  };

  const toggleColorFilter = () => {
    showColor.value = !showColor.value;
  };

  const toggleCategoryFilter = () => {
    showCategory.value = !showCategory.value;
  };

  const togglePriceFilter = () => {
    showPrice.value = !showPrice.value;
  };

  return {
    filterAside,
    showAvailability,
    showCategory,
    showGender,
    showColor,
    showPrice,
    openFilterAside,
    closeFilterAside,
    toggleAvailabilityFilter,
    toggleCategoryFilter,
    toggleColorFilter,
    togglePriceFilter,
    toggleGenderFilter,
  };
});
