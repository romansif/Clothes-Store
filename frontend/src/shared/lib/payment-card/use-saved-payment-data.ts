import { computed, ref, toValue } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import { checkoutSession } from "@/shared/model";
import type { UserPayment } from "@/shared/model";

export const card_id = ref<string>("");

const getPayments = async (userId: string) => {
  return await handler<UserPayment[]>(`/payment/${userId}`, {
    method: "GET",
  });
};

const getPayment = async (paymentId: string) => {
  return await handler<UserPayment>(`/payment/item/${paymentId}`, {
    method: "GET",
  });
};

export const useSavedPaymentsData = () => {
  const userId = localStorage.getItem("userId");

  const {
    data: userPaymentCards,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["userPaymentCards", userId]),

    queryFn: () => {
      if (!userId) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getPayments(userId);
    },

    enabled: computed(() => Boolean(userId)),
  });

  return {
    userPaymentCards: computed(() => (userPaymentCards.value ?? []).filter((p) => p.paymentMethod === "card")),
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};

export const useSavedPaymentData = () => {
  const id = computed(() => toValue(card_id.value) || checkoutSession.addressId || null);

  const {
    data: userPaymentCard,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => ["userPaymentCard", id.value]),

    queryFn: () => {
      if (!id.value) {
        throw new Error("User is not authenticated");
      }

      return getPayment(id.value);
    },

    enabled: computed(() => Boolean(id.value)),
  });

  return {
    userPaymentCard,
    isLoading,
    isFetching,
    isError,
    refetch,
  };
};
