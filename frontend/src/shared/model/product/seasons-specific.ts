import autumn_catalog from "@/assets/photos/season-catalogs/autumn_catalog.webp";
import spring_catalog from "@/assets/photos/season-catalogs/spring_catalog.webp";
import summer_catalog from "@/assets/photos/season-catalogs/summer_catalog.webp";
import winter_catalog from "@/assets/photos/season-catalogs/winter_catalog.webp";

import type { Catalog } from "@/shared/model";
import { ROUTES } from "@/shared/routes";

export const SEASONS_CATALOG: Catalog[] = [
  {
    id: "seasons.spring.id",
    name: "seasons.spring.name",
    title: "seasons.spring.title",
    text: "seasons.spring.text",
    slogan: "seasons.spring.slogan",
    route: ROUTES.spring,
    url: spring_catalog,
  },
  {
    id: "seasons.summer.id",
    name: "seasons.summer.name",
    title: "seasons.summer.title",
    text: "seasons.summer.text",
    slogan: "seasons.summer.slogan",
    route: ROUTES.summer,
    url: summer_catalog,
  },
  {
    id: "seasons.autumn.id",
    name: "seasons.autumn.name",
    title: "seasons.autumn.title",
    text: "seasons.autumn.text",
    slogan: "seasons.autumn.slogan",
    route: ROUTES.autumn,
    url: autumn_catalog,
  },
  {
    id: "seasons.winter.id",
    name: "seasons.winter.name",
    title: "seasons.winter.title",
    text: "seasons.winter.text",
    slogan: "seasons.winter.slogan",
    route: ROUTES.winter,
    url: winter_catalog,
  },
];
