import { computed } from "vue";
import { useI18n } from "vue-i18n";

import { useOrderStore, type OrderPosition, type SellerOrderProps } from "@/entities/order";
import type { Product } from "@/shared/model";
import {imageUrl} from "@/shared/lib";

const COMMISSION_RATE = 0.08;
const round2 = (n: number) => Math.round(n * 100) / 100;

export const useOrder = () => {
  const store = useOrderStore();
  const { t } = useI18n();

  const copyText = async (id: string) => {
    try {
      store.clipboard = true;

      setTimeout(() => {
        store.clipboard = false;
      }, 1500);

      await navigator.clipboard.writeText(id);
    } catch (err) {
      throw new Error("Error while copying");
    }
  };

  const orderQuantity = (product: Product) => {
    const quantityList = product.variants || [];

    const totalCount = quantityList.find((p) => p.size === product.sizes);

    return totalCount?.count ?? 0;
  };

  const orderPreview = (item: OrderPosition | SellerOrderProps) => {
    const image = item?.images;

    return computed(() => (image ?  imageUrl(image) : undefined));
  };

  const orderSetStatus = (item: SellerOrderProps) => {
    let message = "";

    if (item.status === "Convene") {
      message = t("orders.setStatus.acceptToCongregate");
    } else if (item.status === "Congregate") {
      message = t("orders.setStatus.acceptToSent");
    } else if (item.status === "Sent") {
      message = t("orders.setStatus.acceptToEnRoute");
    } else if (item.status === "En Route") {
      message = t("orders.setStatus.acceptToDelivered");
    } else {
      message = t("orders.setStatus.delivered");
    }

    return message;
  };

  const orderItemsPrice = (orderItems: OrderPosition[]) => {
    return computed(() => orderItems.reduce((sum, item) => sum + item.total_price, 0));
  };

  const orderCommission = (orderItems: OrderPosition[]) => {
    return computed(() => orderItems.reduce((sum, item) => sum + round2(item.total_price * COMMISSION_RATE), 0));
  };

  const hasReplace = (status: string) => {
    return computed(() => status !== "Cancelled" && status !== "Delivered");
  };

  return {
    copyText,
    orderQuantity,
    orderPreview,
    orderSetStatus,
    orderItemsPrice,
    orderCommission,
    hasReplace,
  };
};
