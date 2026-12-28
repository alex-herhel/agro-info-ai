import { useLanguage } from "@/common/hooks/useLanguage";
import { useTexts } from "@/common/hooks/useTexts";

import { LANGUAGE_OPTIONS } from "../constants";
import { languageButtonStyle, languageGroupStyle } from "../styles";
import { HEADER_TEXTS } from "../texts";

export function LanguageSwitch() {
  const { language, changeLanguage } = useLanguage();
  const texts = useTexts(HEADER_TEXTS);

  return (
    <div className={languageGroupStyle} role="group" aria-label={texts.languages}>
      {LANGUAGE_OPTIONS.map(({ code, label, name }) => (
        <button
          key={code}
          className={languageButtonStyle}
          type="button"
          lang={code}
          title={name}
          aria-label={name}
          aria-pressed={code === language}
          onClick={() => changeLanguage(code)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
