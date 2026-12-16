export { default as AsideFilterProducts } from "./ui/AsideFilterProducts.vue";
export { default as FilterProducts } from "./ui/FilterProducts.vue";
export { default as HeaderFilter } from "./ui/HeaderFilter.vue";

export { showAvailability, showCategory, showColor, showGender, showPrice } from "./model/filter.refs";
export {
  filterSizeClass,
  filterClass,
  categoryAndCollectionClass,
  sidebarCategoryClass,
  selectedCategoryAndCollectionClass,
  selectedFilterAndSizeClass,
} from "./model/filter-item.variants";
export { filterAside, toggleFilterAside } from "./lib/product-modal";
export {
  toggleAvailabilityFilter,
  toggleCategoryFilter,
  toggleColorFilter,
  toggleGenderFilter,
  togglePriceFilter,
} from "./lib/show-filter";
