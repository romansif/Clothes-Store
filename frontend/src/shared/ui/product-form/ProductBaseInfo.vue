<template>
  <div class="mt-6 flex w-80 flex-col gap-6 rounded bg-white p-4.5 sm:w-160 md:w-full md:p-6.5 md:shadow-xl">
    <div class="flex flex-col gap-1">
      <h2 class="text-2xl font-semibold tracking-wider">{{ t("productForm.basicInfo") }}</h2>
      <span class="text-sm font-medium text-[#A3A3A3]">{{ t("productForm.basicInfoHint") }}</span>
    </div>
    <div class="mt-3 flex gap-6 border-b-2 pb-4">
      <div class="flex w-full flex-col gap-3">
        <label class="flex gap-1 text-xs font-semibold tracking-wider">
          {{ t("productForm.title") }}
          <span v-if="isCreate(route).value" class="text-red-500">*</span>
          <template v-else-if="props.product">
            <span>/</span>
            <span class="text-black uppercase">{{ props.product.title }}</span>
          </template>
        </label>
        <UiInput
          v-model="store.productForm.title"
          :placeholder="t('productForm.titlePh')"
          variant="createProduct"
          :max-length="50"
          :error-message="store.productErrors.title"
        />
      </div>
    </div>
    <div class="flex flex-col gap-6 sm:flex-row">
      <div class="flex w-full flex-col gap-3">
        <label class="flex gap-1 text-xs font-semibold tracking-wider">
          {{ t("productForm.collection") }}
          <span v-if="isCreate(route).value" class="text-red-500">*</span>
          <template v-else-if="props.product">
            <span>/</span>
            <span class="text-black uppercase">{{ props.product.collection.name }}</span>
          </template>
        </label>
        <div class="relative">
          <select
            v-model="store.productForm.collections"
            :class="[
              baseSelectClass(store.productForm.collections),
              store.productErrors.collections ? PRODUCT_FORM_ERROR_CLASS : '',
            ]"
          >
            <option
              v-for="collection in COLLECTIONS"
              :key="collection.name"
              :value="{
                season: collection.season,
                name: collection.name,
                condition: collection.condition,
              }"
            >
              {{
                t("productForm.collectionOption", {
                  name: collection.name,
                  season: t(collection.seasonLabel as string),
                  condition: t(collection.conditionLabel as string),
                })
              }}
            </option>
          </select>
          <span
            v-if="store.productForm.collections.name.length === 0"
            class="absolute top-1/3 left-5 text-sm text-gray-400"
          >
            {{ t("productForm.collectionEmpty") }}
          </span>
        </div>
        <span v-if="store.productErrors.collections" class="text-xs text-red-600">
          {{ t(store.productErrors.collections) }}
        </span>
      </div>
      <div class="flex w-full flex-col gap-3">
        <label class="flex gap-1 text-xs font-semibold tracking-wider">
          {{ t("productForm.category") }}
          <span v-if="isCreate(route).value" class="text-red-500">*</span>
          <template v-else-if="props.product">
            <span>/</span>
            <span class="text-black uppercase">{{ props.product.category }}</span>
          </template>
        </label>
        <select
          v-model="store.productForm.category"
          :class="[
            baseSelectClass(store.productForm.category),
            store.productErrors.category ? PRODUCT_FORM_ERROR_CLASS : '',
          ]"
        >
          <option disabled hidden value="">{{ t("productForm.categoryPh") }}</option>
          <option v-for="category in CATEGORIES" :key="category.category" :value="category.category" class="text-black">
            {{ t(category.categoryLabel) }}
          </option>
        </select>
        <span v-if="store.productErrors.category" class="text-xs text-red-600">
          {{ t(store.productErrors.category) }}
        </span>
      </div>
    </div>
    <div class="flex flex-col gap-6 sm:flex-row">
      <div class="flex w-full flex-col gap-3">
        <label class="flex gap-1 text-xs font-semibold tracking-wider">
          {{ t("productForm.material") }}
          <span v-if="isCreate(route).value" class="text-red-500">*</span>
          <template v-else-if="props.product">
            <span>/</span>
            <span class="text-black uppercase">{{ props.product.material }}</span>
          </template>
        </label>
        <select
          v-model="store.productForm.material"
          :class="[
            baseSelectClass(store.productForm.material),
            store.productErrors.material ? PRODUCT_FORM_ERROR_CLASS : '',
          ]"
        >
          <option disabled hidden value="">{{ t("productForm.materialPh") }}</option>
          <option v-for="material in MATERIALS" :key="material.material" :value="material.material" class="text-black">
            {{ t(material.materialLabel) }}
          </option>
        </select>
        <span v-if="store.productErrors.material" class="text-xs text-red-600">
          {{ t(store.productErrors.material) }}
        </span>
      </div>
      <div class="flex w-full flex-col gap-3">
        <label class="flex gap-1 text-xs font-semibold tracking-wider">
          {{ t("productForm.gender") }}
          <span v-if="isCreate(route).value" class="text-red-500">*</span>
          <template v-else-if="props.product">
            <span>/</span>
            <span class="text-black uppercase">{{ props.product.gender }}</span>
          </template>
        </label>
        <div class="flex flex-col gap-3">
          <select
            v-model="store.productForm.gender"
            :class="[
              baseSelectClass(store.productForm.gender),
              store.productErrors.gender ? PRODUCT_FORM_ERROR_CLASS : '',
            ]"
          >
            <option disabled hidden value="">{{ t("productForm.genderPh") }}</option>
            <option v-for="gender in GENDERS" :key="gender.gender"
                    :value="gender.gender" class="text-black">
              {{ t(gender.genderLabel) }}
            </option>
          </select>
          <span v-if="store.productErrors.gender" class="text-xs text-red-600">
            {{ t(store.productErrors.gender) }}
          </span>
        </div>
      </div>
    </div>
    <div class="flex flex-col gap-6 sm:flex-row">
      <div class="flex w-full flex-col gap-3">
        <label class="flex gap-1 text-xs font-semibold tracking-wider">
          {{ t("productForm.sku") }}
          <span v-if="isCreate(route).value" class="text-red-500">*</span>
          <template v-else-if="props.product">
            <span>/</span>
            <span class="text-black uppercase">{{ props.product.sku }}</span>
          </template>
        </label>
        <IMask
          v-model:value="store.productForm.sku"
          placeholder="BLC-XS-001"
          :mask="SKU_MASK.mask"
          :class="[SKU_CLASS, store.productErrors.sku ? PRODUCT_FORM_ERROR_CLASS : '']"
        />
        <span v-if="store.productErrors.sku" class="text-xs text-red-600">
          {{ t(store.productErrors.sku) }}
        </span>
      </div>
      <div class="flex w-full flex-col gap-3">
        <label class="flex gap-1 text-xs font-semibold tracking-wider">
          {{ t("productForm.price") }}
          <span v-if="isCreate(route).value" class="text-red-500">*</span>
          <template v-else-if="props.product">
            <span>/</span>
            <span class="text-black uppercase">{{ props.product.price }}</span>
          </template>
        </label>
        <UiInput
          v-model="store.productForm.price"
          type="number"
          placeholder="$00.00"
          variant="createProduct"
          :error-message="store.productErrors.price"
        />
      </div>
    </div>
    <div class="flex flex-col gap-3">
      <label class="flex gap-1 text-xs font-semibold tracking-wider">
        {{ t("productForm.description") }}
        <span v-if="isCreate(route).value" class="text-red-500">*</span>
        <template v-else-if="props.product">
          <span>/</span>
          <span class="text-black uppercase">{{ props.product.description }}</span>
        </template>
      </label>
      <UiProductTextarea
        v-model="store.productForm.description"
        class="border bg-white py-4 text-sm sm:px-6 sm:py-5"
        :placeholder="t('productForm.descriptionPh')"
        :error-message="store.productErrors.description"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useRoute } from "vue-router";
import { IMaskComponent as IMask } from "vue-imask";
import {
  baseSelectClass,
  productSpecific,
  SKU_CLASS,
  PRODUCT_FORM_ERROR_CLASS,
  useProductFormStore,
} from "@/shared/model";
import { clearErrorsOnChange, isCreate } from "@/shared/lib";
import { UiInput } from "@/shared/ui/input";
import { UiProductTextarea } from "@/shared/ui/product-textarea";
import type { Product } from "@/shared/model";

const props = defineProps<{
  product?: Product;
}>();

const route = useRoute();
const { t } = useI18n();
const store = useProductFormStore();
const { COLLECTIONS, CATEGORIES, MATERIALS, GENDERS, SKU_MASK } = productSpecific();

clearErrorsOnChange(store.productForm, store.productErrors);
</script>
