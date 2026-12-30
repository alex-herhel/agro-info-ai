import type { ReactNode } from "react";

import { ABOUT_PATH, TOUR_TARGETS } from "@/common/constants";
import { useTexts } from "@/common/hooks/useTexts";
import type { RequestLimit } from "@/common/types";

import {
  noticeContainerStyle,
  noticeCounterStyle,
  noticePrivacyStyle,
  noticeTitleStyle,
} from "../styles";
import { CHAT_TEXTS } from "../texts";

import { ChatLink } from "./ChatLink";

type DemoNoticeProps = { requestLimit: RequestLimit | null; children: ReactNode };

export function DemoNotice({ requestLimit, children }: DemoNoticeProps) {
  const { demo: texts, links } = useTexts(CHAT_TEXTS);

  return (
    <div className={noticeContainerStyle} data-tour={TOUR_TARGETS.demoNotice}>
      <p className={noticeTitleStyle}>{texts.title}</p>
      <p>{texts.about}</p>
      {requestLimit && (
        <p className={noticeCounterStyle}>{texts.left(requestLimit.left, requestLimit.total)}</p>
      )}
      <p className={noticePrivacyStyle}>
        {texts.privacy} <ChatLink name={links.about} url={ABOUT_PATH} />
      </p>
      {children}
    </div>
  );
}
