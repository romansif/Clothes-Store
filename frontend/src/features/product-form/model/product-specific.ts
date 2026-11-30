import type { Category, Collection, Gender, Material } from "@/shared/model";

const COLLECTIONS: Collection[] = [
  {
    season: "Spring",
    condition: "New",
    name: "Essence",
    seasonLabel: "seasons.spring.name",
    conditionLabel: "conditions.new",
  },
  {
    season: "Autumn",
    condition: "Old",
    name: "Silence",
    seasonLabel: "seasons.autumn.name",
    conditionLabel: "conditions.old",
  },
  {
    season: "Summer",
    condition: "New",
    name: "Blueprint",
    seasonLabel: "seasons.summer.name",
    conditionLabel: "conditions.new",
  },
  {
    season: "Autumn",
    condition: "Old",
    name: "Chapter |",
    seasonLabel: "seasons.autumn.name",
    conditionLabel: "conditions.old",
  },
  {
    season: "Summer",
    condition: "New",
    name: "Raw",
    seasonLabel: "seasons.summer.name",
    conditionLabel: "conditions.new",
  },
  {
    season: "Winter",
    condition: "Old",
    name: "Mono",
    seasonLabel: "seasons.winter.name",
    conditionLabel: "conditions.old",
  },
  {
    season: "Spring",
    condition: "New",
    name: "Grid",
    seasonLabel: "seasons.spring.name",
    conditionLabel: "conditions.new",
  },
  {
    season: "Autumn",
    condition: "Old",
    name: "Draft",
    seasonLabel: "seasons.autumn.name",
    conditionLabel: "conditions.old",
  },
  {
    season: "Winter",
    condition: "Old",
    name: "Void",
    seasonLabel: "seasons.winter.name",
    conditionLabel: "conditions.old",
  },
  {
    season: "Spring",
    condition: "New",
    name: "Static",
    seasonLabel: "seasons.spring.name",
    conditionLabel: "conditions.new",
  },
];

const CATEGORIES: Category[] = [
  { category: "Shoes", categoryLabel: "categories.shoes" },
  { category: "Underpants", categoryLabel: "categories.underpants" },
  { category: "Shorts", categoryLabel: "categories.shorts" },
  { category: "Jeans", categoryLabel: "categories.jeans" },
  { category: "Pants", categoryLabel: "categories.pants" },
  { category: "Shirts", categoryLabel: "categories.shirts" },
  { category: "T-shirts", categoryLabel: "categories.tShirts" },
  { category: "Tank top", categoryLabel: "categories.tankTop" },
  { category: "Sweaters", categoryLabel: "categories.sweaters" },
];

const MATERIALS: Material[] = [
  { material: "Cotton", materialLabel: "materials.cotton" },
  { material: "Synthetics", materialLabel: "materials.synthetics" },
  { material: "Wool", materialLabel: "materials.wool" },
  { material: "Flax", materialLabel: "materials.flax" },
  { material: "Polyester", materialLabel: "materials.polyester" },
  { material: "Nylon", materialLabel: "materials.nylon" },
  { material: "Acrylic", materialLabel: "materials.acrylic" },
  { material: "Viscose", materialLabel: "materials.viscose" },
];

const GENDERS: Gender[] = [
  { gender: "Unisex", genderLabel: "genders.unisex" },
  { gender: "Man", genderLabel: "genders.man" },
  { gender: "Woman", genderLabel: "genders.woman" },
  { gender: "Kids", genderLabel: "genders.kids" },
];

const SKU_MASK = {
  mask: "***-**-***",
  definitions: {
    "*": /[a-zA-Z0-9]/,
  },
};

export const productSpecific = () => {
  return {
    COLLECTIONS,
    CATEGORIES,
    MATERIALS,
    GENDERS,

    SKU_MASK,
  };
};
