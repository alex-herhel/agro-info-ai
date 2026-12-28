import type { Language } from "../types";

export function getHectaresText(hectares: number, language: Language) {
  return hectares.toLocaleString(language, { maximumFractionDigits: 2 });
}
