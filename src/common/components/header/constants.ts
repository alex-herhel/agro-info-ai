import icon from "@/app/icon.svg";
import type { Language } from "@/common/types";

export const LOGO_TEXT = "AgroInfo";
/** The header picture: the same file as the tab icon, `src/app/icon.svg`. */
export const LOGO_ICON_PATH: string = icon.src;

/** Every language is named in itself, so it can be found from any other language. */
export const LANGUAGE_OPTIONS: { code: Language; label: string; name: string }[] = [
  { code: "uk", label: "UA", name: "Українська (UA)" },
  { code: "en", label: "EN", name: "English (EN)" },
];
