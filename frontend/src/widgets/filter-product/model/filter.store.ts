import { ref } from "vue";
import { defineStore } from "pinia";

export const useFilterStore = defineStore("filter", () => {
  const filterAside = ref(false);
  const showAvailability = ref(false);
  const showGender = ref(false);
  const showColor = ref(false);
  const showCategory = ref(false);
  const showPrice = ref(false);

  const toggleFilterAside = () => {
    filterAside.value = !filterAside.value;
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
    toggleFilterAside,
    toggleAvailabilityFilter,
    toggleCategoryFilter,
    toggleColorFilter,
    togglePriceFilter,
    toggleGenderFilter,
  };
});
