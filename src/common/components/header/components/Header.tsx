import type { ReactNode } from "react";

import { LOGO_ICON_PATH, LOGO_TEXT } from "../constants";
import { headerActionsStyle, headerContainerStyle, headerLogoIconStyle, headerLogoStyle } from "../styles";

import { LanguageSwitch } from "./LanguageSwitch";

export function Header({ children }: { children: ReactNode }) {
  return (
    <header className={headerContainerStyle}>
      <h1 className={headerLogoStyle}>
        <img className={headerLogoIconStyle} src={LOGO_ICON_PATH} alt="" />
        {LOGO_TEXT}
      </h1>
      <div className={headerActionsStyle}>
        {children}
        <LanguageSwitch />
      </div>
    </header>
  );
}
