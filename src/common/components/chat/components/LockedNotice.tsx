import type { ReactNode } from "react";

import { ABOUT_PATH, SOURCE_CODE_URL } from "@/common/constants";
import { useTexts } from "@/common/hooks/useTexts";

import { chatLockedLinksStyle, chatLockedStyle } from "../styles";
import { CHAT_TEXTS } from "../texts";
import type { LockReason } from "../types";

import { ChatLink } from "./ChatLink";

type LockedNoticeProps = { lockReason: LockReason; children: ReactNode };

export function LockedNotice({ lockReason, children }: LockedNoticeProps) {
  const texts = useTexts(CHAT_TEXTS);

  return (
    <div className={chatLockedStyle}>
      <p>{texts.warnings[lockReason]}</p>
      {children}
      <div className={chatLockedLinksStyle}>
        <ChatLink name={texts.links.about} url={ABOUT_PATH} />
        <ChatLink name={texts.links.sourceCode} url={SOURCE_CODE_URL} />
      </div>
    </div>
  );
}
