import { createI18n } from "vue-i18n";

import { readMigratedCookie, writeCookie } from "@/shared/lib/cookie";

import en from "./locales/en.json";
import ru from "./locales/ru.json";

export type MessageSchema = typeof en;
export type AppLocale = "en" | "ru";

const detectLocale = (): AppLocale => {
  const saved = readMigratedCookie("locale");
  if (saved === "ru" || saved === "en") return saved;
  if (typeof navigator === "undefined") return "en";

  return navigator.language.toLowerCase().startsWith("ru") ? "ru" : "en";
};

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: "en",
  messages: { en, ru },
});

export const setLocale = (locale: AppLocale) => {
  i18n.global.locale.value = locale;
  writeCookie("locale", locale);
  if (typeof document !== "undefined") document.documentElement.lang = locale;
};
