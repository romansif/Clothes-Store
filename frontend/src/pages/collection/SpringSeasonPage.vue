<template>
  <main class="flex flex-col">
    <SeasonsHeader />
    <Transition name="view" mode="out-in">
      <GridSkeleton v-if="isLoading" variant="season" />
      <ErrorState v-else-if="isError" variant="season-list" :loading="isFetching" @reload="refetch()" />
      <div v-else-if="seasonCatalog.length" class="flex flex-col gap-5">
        <SeasonList :user="user" :array="seasonCatalog" variant="season" />
        <Pagination :total-pages="totalPages" />
      </div>
      <EmptyState v-else variant="season-list" :loading="isFetching" @reload="refetch()" />
    </Transition>
  </main>
</template>

<script setup lang="ts">
import { useUserData } from "@/shared/lib";
import { useSeasonProductData } from "@/widgets/season-list";
import { SeasonsHeader } from "@/widgets/navigation";
import { SeasonList } from "@/widgets/season-list";
import { EmptyState, ErrorState } from "@/shared/ui/state";
import { Pagination } from "@/shared/ui/pagination";
import { GridSkeleton } from "@/shared/ui/grid-skeleton";

const { user } = useUserData();
const { seasonCatalog, totalPages, isLoading, isFetching, isError, refetch } = useSeasonProductData("Spring");
</script>
