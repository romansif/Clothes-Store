<template>
  <li
      class="grid w-full grid-cols-1 items-start gap-6 rounded-xl bg-white p-4
           sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-6
           md:grid-rows-[auto_1fr] md:gap-x-10 md:gap-y-5"
  >
    <!-- Превью: на md занимает обе строки слева -->
    <div class="md:row-span-2">
      <ProductPreview
          :user="props.user"
          :product="props.product"
          :array="props.myProducts"
          :favorite="props.favorite"
          :variant="'myProduct'"
          @toggle-to-favorite="toggleFavorite({ favorite: props.favorite, product: props.product })"
      />
    </div>

    <!-- Основная информация: справа от превью начиная с sm -->
    <div class="flex min-w-0 flex-col gap-4 lg:gap-5">
      <div class="flex items-start justify-between gap-4">
        <h1 class="min-w-0 text-2xl font-bold break-words lg:text-3xl">{{ props.product.title }}</h1>
        <div class="flex shrink-0 items-center gap-5">
          <router-link :to="{ name: 'edit/product', params: { id: getProductId(props.product) } }">
            <img :src="pencil" alt="" class="w-7 cursor-pointer transition duration-400 hover:scale-120" />
          </router-link>
          <slot />
        </div>
      </div>

      <span class="font-montserrat text-sm font-medium text-[#A3A3A3] uppercase">
        {{ t("myProduct.sku", { sku: props.product.sku }) }}
      </span>

      <div class="flex flex-wrap items-center gap-2.5 text-sm font-medium">
        <span class="rounded-full bg-gray-100 px-3 py-1.5">{{ props.product.category }}</span>
        <span class="rounded-full bg-gray-100 px-3 py-1.5">{{ props.product.material }}</span>
        <span class="rounded-full bg-gray-100 px-3 py-1.5">{{ props.product.gender }}</span>
        <span class="rounded-full bg-[#F7F1E8] px-3 py-1.5 text-[#8C6A3F]">
          {{ t("myProduct.collection", { name: props.product.collection.name }) }}
        </span>
      </div>

      <div class="flex flex-col gap-1 text-sm text-[#A3A3A3] lg:flex-row lg:gap-2.5">
        <h4 class="shrink-0">{{ t("myProduct.description") }}</h4>
        <span class="font-medium">{{ props.product.description }}</span>
      </div>
    </div>

    <!-- Детали: на sm на всю ширину под превью, на md в правой колонке -->
    <div class="flex min-w-0 flex-col gap-4 sm:col-span-2 md:col-span-1 md:col-start-2 lg:gap-5">
      <div class="grid w-full max-w-xl grid-cols-3 rounded-xl border-2 border-gray-300 py-2.5 font-medium">
        <div class="flex min-w-0 flex-col gap-2.5 border-r-2 border-gray-300 px-3 lg:px-5">
          <h4 class="text-sm text-[#A3A3A3] lg:text-base">{{ t("myProduct.sold") }}</h4>
          <div class="flex items-end gap-1">
            <span class="font-montserrat text-xl font-bold lg:text-3xl">{{ soldItemQuantity }}</span>
            <span class="text-sm text-[#A3A3A3]">{{ t("common.pcs") }}</span>
          </div>
        </div>
        <div class="flex min-w-0 flex-col gap-2.5 border-r-2 border-gray-300 px-3 lg:px-5">
          <h4 class="text-sm text-[#A3A3A3] lg:text-base">{{ t("myProduct.revenue") }}</h4>
          <span class="font-montserrat truncate text-xl font-bold text-[#8C6A3F] lg:text-3xl">
            $ {{ soldItemTotalPrice }}
          </span>
        </div>
        <div class="flex min-w-0 flex-col gap-2.5 px-3 lg:px-5">
          <h4 class="text-sm text-[#A3A3A3] lg:text-base">{{ t("myProduct.inOrders") }}</h4>
          <span class="font-montserrat text-xl font-bold lg:text-3xl">{{ inOrdersItemQuantity }}</span>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-x-10 gap-y-3 font-medium">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="text-sm text-[#A3A3A3]">{{ t("myProduct.colors") }}</span>
          <span
              v-for="color in props.product.colors"
              :key="color.hex"
              class="h-7 w-7 rounded-full border-2 border-gray-300 shadow-md"
              :style="{ background: color.hex }"
          ></span>
        </div>
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="text-sm text-[#A3A3A3]">{{ t("myProduct.sizes") }}</span>
          <span
              v-for="size in props.product.sizes"
              :key="size"
              class="flex h-7 w-10 items-center justify-center rounded-lg border-2 border-gray-300 text-sm shadow-md"
          >
            {{ size }}
          </span>
        </div>
      </div>

      <div class="flex flex-wrap items-end justify-between gap-4 border-t-2 border-gray-300 pt-2.5">
        <div class="flex items-end gap-1">
          <span class="font-montserrat text-2xl font-bold text-gray-900 sm:text-4xl">$ {{ props.product.price }}</span>
          <span class="text-sm font-medium text-[#A3A3A3]">{{ t("myProduct.perItem") }}</span>
        </div>
        <UiButton name="Stack Info" variant="stackInfo" @click="toggleStackInfo" />
      </div>
    </div>

    <Teleport to="body">
      <Transition name="modal">
        <StackInfoModal v-if="stackInfo" :product="props.product" />
      </Transition>
    </Teleport>
  </li>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { previewHelper } from "@/shared/ui/product-card";
import { useToggleFavorite } from "@/shared/api";
import { useSoldItem } from "@/shared/lib";
import { stackInfo, toggleStackInfo } from "@/entities/my-product-item";
import { UiButton } from "@/shared/ui/button";
import { ProductPreview } from "@/shared/ui/product-card";
import { StackInfoModal } from "@/entities/my-product-item";
import type { FavoriteItem, Product, User } from "@/shared/model";

import pencil from "@/assets/icons/my-products/pencil.svg";

const props = defineProps<{
  user: User | undefined;
  product: Product;
  myProducts: Product[];
  favorite: FavoriteItem[];
}>();

const { t } = useI18n();
const { getProductId } = previewHelper();
const { toggleFavorite } = useToggleFavorite();
const { soldItemQuantity, soldItemTotalPrice, inOrdersItemQuantity } = useSoldItem(props.product.id);
</script>
