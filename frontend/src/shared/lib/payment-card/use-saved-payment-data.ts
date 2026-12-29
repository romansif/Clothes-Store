import { computed, toValue } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler, queryKeys } from "@/shared/api";
import { usePaymentEditStore } from "@/shared/lib";
import { useAuthStore, useCheckoutSessionStore } from "@/shared/model";
import type { UserPayment } from "@/shared/model";

const getPayments = async (userId: string | null) => {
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
  const auth = useAuthStore();
  const userId = computed(() => auth.userId);

  const {
    data: userPaymentCards,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.userPaymentCards, userId.value]),

    queryFn: () => {
      if (!userId.value) {
        throw new Error("Пользователь не зарегистрирован");
      }

      return getPayments(userId.value);
    },

    enabled: computed(() => Boolean(userId.value)),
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
  const store = useCheckoutSessionStore();
  const paymentModal = usePaymentEditStore();

  const id = computed(() => toValue(paymentModal.card_id) || store.session.paymentId || null);

  const {
    data: userPaymentCard,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useQuery({
    queryKey: computed(() => [...queryKeys.userPaymentCard, id.value]),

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
