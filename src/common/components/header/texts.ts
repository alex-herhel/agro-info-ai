import type { Language } from "@/common/types";

const EN_TEXTS = { languages: "Interface language" };
const UK_TEXTS: typeof EN_TEXTS = { languages: "Мова інтерфейсу" };

export const HEADER_TEXTS: Record<Language, typeof EN_TEXTS> = { en: EN_TEXTS, uk: UK_TEXTS };
