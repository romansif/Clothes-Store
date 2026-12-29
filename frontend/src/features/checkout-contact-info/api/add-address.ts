import { useRouter } from "vue-router";
import { useMutation } from "@tanstack/vue-query";

import { addContactInfoSchema, useInformationFormStore } from "@/entities/checkout-information";
import { handler } from "@/shared/api";
import { applyErrors, applyZodErrors } from "@/shared/lib";
import { useCheckoutSessionStore } from "@/shared/model";
import { ROUTES } from "@/shared/routes";
import { useBaseModals } from "@/shared/ui/notification";

export const useConfirmInformation = () => {
  const { openNotify } = useBaseModals();
  const store = useInformationFormStore();
  const checkoutStore = useCheckoutSessionStore();

  const router = useRouter();

  const confirmInformation = async () => {
    if (!checkoutStore.session.contactId || !checkoutStore.session.addressId) {
      await openNotify({ variant: "information", state: "error" });
      return;
    }
    store.reset();

    await openNotify({ variant: "information", state: "success" });
    await router.push({ name: ROUTES.checkoutShipping });
  };

  return {
    confirmInformation,
  };
};

export const useCreateInformation = () => {
  const { openNotify } = useBaseModals();
  const store = useInformationFormStore();
  const checkoutStore = useCheckoutSessionStore();

  const router = useRouter();

  const {
    mutate: createInformation,
    isPending,
    isError,
    isSuccess,
  } = useMutation({
    mutationKey: ["createInformation"],
    mutationFn: async () => {
      const result = addContactInfoSchema.safeParse(store.form);
      if (!result.success) {
        applyZodErrors(result.error, store.errors);
        return null;
      }

      return await handler(`/address`, {
        method: "POST",
        body: JSON.stringify(store.form),
      });
    },

    onSuccess: async (address) => {
      checkoutStore.session.contactId = address.id;
      checkoutStore.session.addressId = address.id;

      store.reset();

      await openNotify({ variant: "information", state: "success" });
      await router.push({ name: ROUTES.checkoutShipping });
    },

    onError: (err) => {
      applyErrors(err, store.errors);
    },
  });

  return {
    createInformation,
    isPending,
    isError,
    isSuccess,
  };
};
