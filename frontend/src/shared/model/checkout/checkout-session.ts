import { reactive, watch } from "vue";
import { defineStore } from "pinia";

export type DeliveryMethod = "standard" | "express";

const emptySession = () => ({
  contactId: "",
  addressId: "",
  delivery: "",
  paymentId: "",
  receipt: {
    price: 0,
    commissionPrice: 0,
    totalPrice: 0,
  },
});

export const useCheckoutSessionStore = defineStore("checkoutSession", () => {
  const session = reactive(emptySession());

  const load = () => {
    if (typeof window === "undefined") return;
    try {
      const saved = sessionStorage.getItem("checkoutSession");
      if (saved) Object.assign(session, JSON.parse(saved));
    } catch {}
  };

  const save = () => {
    console.log("save", JSON.stringify(session));
    if (typeof window === "undefined") return;
    try {
      sessionStorage.setItem("checkoutSession", JSON.stringify(session));
    } catch {}
  };

  const reset = () => {
    Object.assign(session, emptySession());
    if (typeof window !== "undefined") sessionStorage.removeItem("checkoutSession");
  };

  watch(session, save);

  load();

  return {
    session,
    load,
    reset,
  };
});
