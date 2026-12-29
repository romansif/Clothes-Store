import { computed, toValue } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { useAddressEditStore } from "@/shared/lib";
import { useAuthStore, useCheckoutSessionStore } from "@/shared/model";
import type { UserContactInfo } from "@/shared/model";

const getAddresses = async (userId: string | null) => {
  return await handler<UserContactInfo[]>(`/address/${userId}`, {
    method: "GET",
  });
};

const getAddress = async (addressId: string) => {
  return await handler<UserContactInfo>(`/address/item/${addressId}`, {
    method: "GET",
  });
};

export const useSavedAddressesData = () => {
  const auth = useAuthStore();
  const userId = computed(() => auth.userId);

  const {
    data: userAddresses,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.userAddresses, userId.value]),

    queryFn: () => {
      if (!userId.value) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getAddresses(userId.value);
    },

    enabled: computed(() => Boolean(userId.value)),
  });

  return {
    userAddresses: computed(() => userAddresses.value ?? []),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};

export const useSavedAddressData = () => {
  const store = useCheckoutSessionStore();
  const addressModal = useAddressEditStore();

  const id = computed(() => toValue(addressModal.address_id) || store.session.addressId || null);

  const {
    data: userAddress,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.userAddress, id.value]),

    queryFn: () => {
      if (!store.session.addressId) {
        throw new Error("User is not authenticated");
      } else if (!id.value) {
        throw new Error("Address id is required");
      }

      return getAddress(id.value);
    },

    enabled: computed(() => Boolean(id.value)),
  });

  return {
    userAddress,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
