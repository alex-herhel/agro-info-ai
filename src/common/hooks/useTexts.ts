import type { Language } from "../types";

import { useLanguage } from "./useLanguage";

export function useTexts<Texts>(dictionary: Record<Language, Texts>) {
  return dictionary[useLanguage().language];
}
