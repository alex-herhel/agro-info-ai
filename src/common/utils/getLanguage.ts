import { DEFAULT_LANGUAGE, LANGUAGES } from "../constants";

/** The cookie can hold anything, so only the known codes are accepted. */
export function getLanguage(value: string | undefined) {
  return LANGUAGES.find((language) => language === value) ?? DEFAULT_LANGUAGE;
}
