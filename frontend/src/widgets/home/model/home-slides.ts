import archive_slide from "@/assets/photos/home-slides/archive_slide.webp";
import autumn_slide from "@/assets/photos/home-slides/autumn_slide.webp";
import classic_slide from "@/assets/photos/home-slides/classic_slide.webp";

import type { Slide } from "@/shared/model";

export const HOME_SLIDES: Slide[] = [
  {
    id: 1,
    title: "home.slides.autumn.title",
    title1: "home.slides.autumn.title1",
    text: "home.slides.autumn.text",
    routeText: "home.slides.autumn.route",
    routeName: "shop/autumn-catalog",
    url: autumn_slide,
  },
  {
    id: 2,
    title: "home.slides.classic.title",
    title1: "home.slides.classic.title1",
    text: "home.slides.classic.text",
    routeText: "home.slides.classic.route",
    routeName: "shop/new-collections",
    url: classic_slide,
  },
  {
    id: 3,
    title: "home.slides.past.title",
    title1: "home.slides.past.title1",
    text: "home.slides.past.text",
    routeText: "home.slides.past.route",
    routeName: "shop",
    url: archive_slide,
  },
];

