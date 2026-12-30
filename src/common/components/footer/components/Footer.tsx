import { ABOUT_PATH, DATA_SOURCES, SOURCE_CODE_URL } from "@/common/constants";
import { useTexts } from "@/common/hooks/useTexts";
import { getContacts } from "@/common/utils/getContacts";

import { FOOTER_NAME } from "../constants";
import {
  footerContainerStyle,
  footerLinksStyle,
  footerNameStyle,
  footerSourcesStyle,
  footerSourcesTitleStyle,
  footerTopRowStyle,
} from "../styles";
import { FOOTER_TEXTS } from "../texts";

import { FooterLink } from "./FooterLink";

export function Footer() {
  const texts = useTexts(FOOTER_TEXTS);

  return (
    <footer className={footerContainerStyle}>
      <div className={footerTopRowStyle}>
        <p>
          <span className={footerNameStyle}>{FOOTER_NAME}</span>{" "}
          {texts.demo}
        </p>
        <div className={footerLinksStyle}>
          <FooterLink name={texts.about} url={ABOUT_PATH} />
          <FooterLink name={texts.sourceCode} url={SOURCE_CODE_URL} />
          {getContacts().map((contact) => (
            <FooterLink key={contact.url} {...contact} />
          ))}
        </div>
      </div>
      <div className={footerSourcesStyle}>
        <span className={footerSourcesTitleStyle}>{texts.sources}</span>
        {DATA_SOURCES.map(({ name, url, license }) => (
          <span key={url}>
            <FooterLink name={name} url={url} />
            {license && (
              <>
                {" "}
                (<FooterLink {...license} />)
              </>
            )}
          </span>
        ))}
      </div>
    </footer>
  );
}
