import { computed, toValue } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import { useAddressEditStore } from "@/shared/lib";
import { useAuthStore, useCheckoutSessionStore } from "@/shared/model";
import type { UserContactInfo } from "@/shared/model";

const getAddresses = async (userId: string) => {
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
  const userId = auth.userId;

  const {
    data: userAddresses,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["userAddresses", userId]),

    queryFn: () => {
      if (!userId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getAddresses(userId);
    },

    enabled: computed(() => Boolean(userId)),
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
    queryKey: computed(() => ["userAddress", id.value]),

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
