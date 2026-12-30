import { useTexts } from "@/common/hooks/useTexts";

import { HOME_PATH } from "../constants";
import { backLinkStyle } from "../styles";
import { ABOUT_TEXTS } from "../texts";

export function BackLink() {
  const texts = useTexts(ABOUT_TEXTS);

  return (
    <a className={backLinkStyle} href={HOME_PATH}>
      {texts.back}
    </a>
  );
}
