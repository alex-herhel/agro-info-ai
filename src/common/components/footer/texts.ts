import type { Language } from "@/common/types";

const EN_TEXTS = {
  demo: "Demo version: AI assesses only the weather of the plot.",
  sources: "Map data:",
};

const UK_TEXTS: typeof EN_TEXTS = {
  demo: "Демоверсія: ШІ оцінює лише погоду ділянки.",
  sources: "Дані мапи:",
};

export const FOOTER_TEXTS: Record<Language, typeof EN_TEXTS> = { en: EN_TEXTS, uk: UK_TEXTS };
