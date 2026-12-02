import type { Slide } from "@/shared/model";

import month_slide from "@/assets/photos/main-slides/month-slide.webp";
import winter_slide from "@/assets/photos/main-slides/winter_slide.webp";
import archive_slide from "@/assets/photos/home-slides/archive_slide.webp";

export const MAIN_SLIDES: Slide[] = [
    {
        id: 1,
        title: "home.slides.month.title",
        text: "home.slides.month.text",
        url: month_slide,
    },
    {
        id: 2,
        title: "home.slides.winter.title",
        text: "home.slides.winter.text",
        url: winter_slide,
    },
    {
        id: 3,
        title: "home.slides.archive.title",
        text: "home.slides.archive.text",
        url: archive_slide,
    },
];