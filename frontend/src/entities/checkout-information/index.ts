export { default as AddressForm } from "./ui/AddressForm.vue";
export { default as ContactForm } from "./ui/ContactForm.vue";
export { default as CheckoutAddressItem } from "./ui/CheckoutAddressItem.vue";
export { default as CheckoutInfoItem } from "./ui/CheckoutInfoItem.vue";

export type * from "./model/information-form.types";

export { useInformationFormStore } from "./model/information-form.store";
export { useInformationItemStore } from "./model/information-item.store";
export {
  POSTAL_CODE_CLASS,
  INFORMATION_SELECT_PHONE_CLASS,
  INFORMATION_PHONE_CLASS,
} from "./model/information-form.variants";
export { postalCode } from "./model/information-mask";
export { addContactInfoSchema } from "./model/information-schemas";
