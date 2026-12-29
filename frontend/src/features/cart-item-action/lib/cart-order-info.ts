import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";

import { useAgreeFormStore } from "@/features/cart-item-action";
import { useCartData } from "@/entities/cart-item";
import type { CartItem } from "@/entities/cart-item";
import { ROUTES } from "@/shared/routes";

const COMMISSION_RATE = 0.08;
const round2 = (n: number) => Math.round(n * 100) / 100;

export const useCartOrderInfo = () => {
  const store = useAgreeFormStore();

  const { t } = useI18n();
  const { cart } = useCartData();
  const router = useRouter();

  const checkedItems = computed(() => {
    return cart.value.filter((item: CartItem) => item.checked);
  });

  const price = computed(() => {
    return checkedItems.value.reduce((sum: number, item: CartItem) => sum + Number(item.price) * Number(item.quantity), 0);
  });

  const commissionPrice = computed(() => {
    return round2(price.value * COMMISSION_RATE);
  });

  const totalPrice = computed(() => {
    return price.value + commissionPrice.value;
  });

  const toggleAgree = () => {
    store.form.agree = !store.form.agree;
  };

  const continueToOrder = async () => {
    const isChecked = cart.value.some((item) => item.checked);

    try {
      if (!store.form.agree && !isChecked) {
        store.errors.agree = t("errors.selectItemsAndAgree");
        return;
      } else if (!store.form.agree) {
        store.errors.agree = t("errors.agreeTerms");
        return;
      } else if (!isChecked) {
        store.errors.agree = t("errors.selectItems");
        return;
      } else {
        store.errors.agree = "";
        store.form.agree = false;

        await router.push({ name: ROUTES.checkoutInformation });
      }
    } catch (err) {
      throw new Error(`Failed to go the create order:`);
    }
  };

  return {
    price,
    commissionPrice,
    totalPrice,
    toggleAgree,
    continueToOrder,
  };
};
