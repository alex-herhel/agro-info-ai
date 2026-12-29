import type { Language, OblastCode } from "@/common/types";

import { MAP_TEXTS, OBLAST_NAMES } from "../texts";
import type { OblastOption } from "../types";

export function getOblastName(code: OblastCode, language: Language) {
  return OBLAST_NAMES[language][code];
}

/** An empty code means the whole country. */
export function getOblastOptions(language: Language): OblastOption[] {
  const oblasts = Object.entries(OBLAST_NAMES[language])
    .map(([code, name]) => ({ code, name }))
    .sort((first, second) => first.name.localeCompare(second.name, language));

  return [{ code: "", name: MAP_TEXTS[language].toolbar.wholeCountry }, ...oblasts];
}
