import { ref } from "vue";
import { defineStore } from "pinia";

import type { SizeGuide, SizesShoes } from "@/shared/model";

const SIZES_SHOES: SizesShoes[] = [
  { name: "39" },
  { name: "40" },
  { name: "41" },
  { name: "42" },
  { name: "43" },
  { name: "44" },
  { name: "45" },
  { name: "46" },
];

const WOMAN_SIZES_SHOES: SizesShoes[] = [
  { name: "35" },
  { name: "36" },
  { name: "37" },
  { name: "38" },
  { name: "39" },
  { name: "40" },
  { name: "41" },
];

const OUTER_WEAR_SIZE_GUIDE: SizeGuide[] = [
  { name: "measurements.height", values: ["163", "168", "173", "178", "183", "188"] },
  { name: "measurements.chest", values: ["86", "92", "98", "104", "110", "116"] },
  { name: "measurements.waist", values: ["68", "72", "78", "84", "90", "96"] },
  { name: "measurements.length", values: ["64", "66", "68", "70", "72", "74"] },
];

const WOMAN_OUTER_WEAR_SIZE_GUIDE: SizeGuide[] = [
  { name: "measurements.height", values: ["158", "164", "168", "170", "172", "176"] },
  { name: "measurements.chest", values: ["80", "84", "88", "94", "100", "106"] },
  { name: "measurements.waist", values: ["62", "66", "70", "76", "82", "88"] },
  { name: "measurements.length", values: ["58", "60", "62", "64", "66", "68"] },
];

const UNDER_WEAR_SIZE_GUIDE: SizeGuide[] = [
  { name: "measurements.height", values: ["163", "168", "173", "178", "183", "188"] },
  { name: "measurements.length", values: ["66", "70", "76", "81", "87", "94"] },
  { name: "measurements.hips", values: ["90", "94", "99", "105", "111", "119"] },
  { name: "measurements.waist", values: ["77", "80", "82", "84", "86", "88"] },
];

const WOMAN_UNDER_WEAR_SIZE_GUIDE: SizeGuide[] = [
  { name: "measurements.height", values: ["158", "164", "168", "170", "172", "176"] },
  { name: "measurements.length", values: ["94", "96", "98", "100", "102", "104"] },
  { name: "measurements.hips", values: ["88", "92", "96", "102", "108", "114"] },
  { name: "measurements.waist", values: ["62", "66", "70", "76", "82", "88"] },
];

const SHOES_SIZE_GUIDE: SizeGuide[] = [{ name: "measurements.length", values: ["25", "25.7", "26.3", "27", "27.7", "28.3", "29", "29.7"] }];

const WOMAN_SHOES_SIZE_GUIDE: SizeGuide[] = [{ name: "measurements.length", values: ["22.3", "23", "23.7", "24.3", "25", "25.7", "26.3"] }];

const OUTER_WEAR = ["Shirts", "T-shirts", "Tank top", "Sweaters"];

const UNDER_WEAR = ["Underpants", "Shorts", "Jeans", "Pants"];

export const sizeGuide = () => {
  return {
    SIZES_SHOES,
    WOMAN_SIZES_SHOES,

    OUTER_WEAR_SIZE_GUIDE,
    WOMAN_OUTER_WEAR_SIZE_GUIDE,

    UNDER_WEAR_SIZE_GUIDE,
    WOMAN_UNDER_WEAR_SIZE_GUIDE,

    SHOES_SIZE_GUIDE,
    WOMAN_SHOES_SIZE_GUIDE,

    OUTER_WEAR,
    UNDER_WEAR,
  };
};

export const useSizeGuideStore = defineStore("sizeGuide", () => {
  const unit = ref("CM");

  const sizeGuideModel = ref(false);

  const toggleSizeGuide = () => {
    sizeGuideModel.value = !sizeGuideModel.value;
  };

  return {
    unit,
    sizeGuideModel,
    toggleSizeGuide,
  };
});
