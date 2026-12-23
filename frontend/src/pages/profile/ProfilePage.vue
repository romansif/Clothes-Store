<script setup lang="ts">
import { useUserData } from "@/shared/lib";
import { ProfileSettings, ProfileNotLoggedIn, ProfileSkeleton } from "@/widgets/profile";
import { ErrorState } from "@/shared/ui/state";
import { useAuthStore } from "@/shared/model";

const auth = useAuthStore();
const { user, isLoading, isFetching, isError, refetch } = useUserData();
</script>

<template>
  <Transition name="view" mode="out-in">
    <div
      class="flex min-h-[calc(100svh-101px-2rem)] items-center justify-center md:min-h-[calc(100svh-101px-2.5rem)] lg:min-h-[calc(100svh-101px-4rem)]"
    >
      <ProfileSkeleton v-if="isLoading" />
      <ErrorState v-else-if="isError" variant="user" :loading="isFetching" @reload="refetch()" />
      <ProfileSettings v-else-if="user" :user="user" />
      <ProfileNotLoggedIn v-else-if="!auth.userId" />
    </div>
  </Transition>
</template>
