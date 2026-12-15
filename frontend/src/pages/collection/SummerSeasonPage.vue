<template>
  <main class="flex flex-col">
    <SeasonsHeader />
    <Transition name="view" mode="out-in">
      <Loader v-if="isLoading" variant="season-list" />
      <ErrorState v-else-if="isError" variant="season-list" :loading="isFetching" @reload="refetch()" />
      <div
        v-else-if="seasonCatalog.length"
        :class="['flex min-w-0 gap-10', seasonCatalog.length ? '' : 'justify-center']"
      >
        <SeasonList :user="user" :array="seasonCatalog" variant="season" />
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
import { EmptyState, ErrorState, Loader } from "@/shared/ui/state";

const { user } = useUserData();
const { seasonCatalog, isLoading, isFetching, isError, refetch } = useSeasonProductData("Summer");
</script>
