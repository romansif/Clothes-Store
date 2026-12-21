import { computed } from "vue";
import { useQuery } from "@tanstack/vue-query";

import { handler } from "@/shared/api";
import type { SoldStats } from "@/shared/model";

export const getSoldStats = async () => {
  return await handler<SoldStats[]>("/orders/stats/products", {
    method: "GET",
  });
};

export const useSoldStatsData = () => {
  const { data: productSold } = useQuery({
    queryKey: ["productSold"],
    queryFn: () => getSoldStats(),
  });

  return {
    productSold: computed(() => productSold.value ?? []),
  };
};
