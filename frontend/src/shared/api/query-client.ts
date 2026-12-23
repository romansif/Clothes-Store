import { QueryClient } from "@tanstack/vue-query";

export const createQueryClient = () =>
    new QueryClient({
      defaultOptions: { queries: { retry: 1, staleTime: 30_000, refetchOnWindowFocus: false } },
    });

export const queryClient = createQueryClient();
