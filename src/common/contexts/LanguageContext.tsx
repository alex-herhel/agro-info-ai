"use client";

import { createContext, useState, type ReactNode } from "react";

import { DEFAULT_LANGUAGE, LANGUAGE_COOKIE, LANGUAGE_COOKIE_ATTRIBUTES } from "../constants";
import type { Language } from "../types";

type LanguageContextValue = {
  language: Language;
  changeLanguage: (language: Language) => void;
};

type LanguageProviderProps = {
  initialLanguage: Language;
  children: ReactNode;
};

export const LanguageContext = createContext<LanguageContextValue>({
  language: DEFAULT_LANGUAGE,
  changeLanguage: () => {},
});

export function LanguageProvider({ initialLanguage, children }: LanguageProviderProps) {
  const [language, setLanguage] = useState(initialLanguage);

  function changeLanguage(newLanguage: Language) {
    setLanguage(newLanguage);
    document.documentElement.lang = newLanguage;
    document.cookie = `${LANGUAGE_COOKIE}=${newLanguage}; ${LANGUAGE_COOKIE_ATTRIBUTES}`;
  }

  return <LanguageContext value={{ language, changeLanguage }}>{children}</LanguageContext>;
}
