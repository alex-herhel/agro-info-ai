import type { Language } from "@/common/types";

const EN_TEXTS = {
  demo: "Demo version: land analysis is not available yet.",
  sources: "Map data:",
};

const UK_TEXTS: typeof EN_TEXTS = {
  demo: "Демоверсія: аналіз землі поки недоступний.",
  sources: "Дані мапи:",
};

export const FOOTER_TEXTS: Record<Language, typeof EN_TEXTS> = { en: EN_TEXTS, uk: UK_TEXTS };
