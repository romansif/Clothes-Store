import { ref } from "vue";

import { useReviewDashboardStore } from "@/features/review-dashboard";

const reviewLabelKeys: Record<string, string> = {
  "All reviews": "reviews.filter.all",
  "With photos": "reviews.filter.withPhotos",
  Latest: "reviews.filter.latest",
  "Highest rated": "reviews.filter.highest",
  "Lowest rated": "reviews.filter.lowest",
};

export const reviewLabelKey = (name: string) => reviewLabelKeys[name] ?? name;

export const filterReviews = () => {
  const store = useReviewDashboardStore();

  const reviewsType = ref<Record<string, boolean>>({
    "All reviews": true,
    "With photos": false,
    Latest: false,
    "Highest rated": false,
    "Lowest rated": false,
  });

  const setActiveKey = (targetObj: Record<string, boolean>, selectedKey: string) => {
    Object.keys(targetObj).forEach((key) => {
      targetObj[key] = key === selectedKey;
    });
  };

  const toggleFilter = async (value: string) => {
    setActiveKey(reviewsType.value, value);

    store.reviewFilter = value;
  };

  return {
    reviewsType,
    toggleFilter,
  };
};
