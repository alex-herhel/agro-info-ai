import type { Language } from "@/common/types";

const EN_TEXTS = {
  demo: "Demo version: AI assesses only the weather of the plot.",
  about: "About the demo and privacy",
  sourceCode: "Source code",
  sources: "Data:",
};

const UK_TEXTS: typeof EN_TEXTS = {
  demo: "Демоверсія: ШІ оцінює лише погоду ділянки.",
  about: "Про демо і приватність",
  sourceCode: "Вихідний код",
  sources: "Дані:",
};

export const FOOTER_TEXTS: Record<Language, typeof EN_TEXTS> = { en: EN_TEXTS, uk: UK_TEXTS };
