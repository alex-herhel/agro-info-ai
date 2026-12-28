import { useTexts } from "@/common/hooks/useTexts";

import { DATA_SOURCES, FOOTER_NAME } from "../constants";
import { footerContainerStyle, footerLinkStyle, footerNameStyle, footerSourcesStyle } from "../styles";
import { FOOTER_TEXTS } from "../texts";

export function Footer() {
  const texts = useTexts(FOOTER_TEXTS);

  return (
    <footer className={footerContainerStyle}>
      <p>
        <span className={footerNameStyle}>{FOOTER_NAME}</span> · {texts.demo}
      </p>
      <div className={footerSourcesStyle}>
        <span>{texts.sources}</span>
        {DATA_SOURCES.map(({ name, url }) => (
          <a key={url} className={footerLinkStyle} href={url} target="_blank" rel="noreferrer">
            {name}
          </a>
        ))}
      </div>
    </footer>
  );
}
