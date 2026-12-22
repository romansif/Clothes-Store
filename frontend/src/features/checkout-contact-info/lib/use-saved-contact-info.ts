import { useInformationItemStore } from "@/entities/checkout-information";
import { useCheckoutSessionStore } from "@/shared/model";
import type { UserContactInfo } from "@/shared/model";

export const useSavedInfo = () => {
  const store = useInformationItemStore();
  const checkoutStore = useCheckoutSessionStore();

  const useSavedContactInfo = (info: UserContactInfo) => {
    checkoutStore.session.contactId = info.id;
    store.isChosenContactInfo = true;
  };

  const useSavedAddress = (info: UserContactInfo) => {
    checkoutStore.session.addressId = info.id;
    store.isChosenAddress = true;
  };

  return {
    useSavedContactInfo,
    useSavedAddress,
  };
};
