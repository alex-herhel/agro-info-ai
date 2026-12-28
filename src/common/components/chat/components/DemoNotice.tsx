import { TOUR_TARGETS } from "@/common/constants";
import { useTexts } from "@/common/hooks/useTexts";

import { REQUEST_LIMIT } from "../constants";
import { noticeContainerStyle, noticeCounterStyle, noticeTitleStyle } from "../styles";
import { CHAT_TEXTS } from "../texts";

type DemoNoticeProps = { requestCount: number; isKeySet: boolean };

export function DemoNotice({ requestCount, isKeySet }: DemoNoticeProps) {
  const texts = useTexts(CHAT_TEXTS).demo;

  return (
    <div className={noticeContainerStyle} data-tour={TOUR_TARGETS.demoNotice}>
      <p className={noticeTitleStyle}>{texts.title}</p>
      <p>{texts.limit}</p>
      <p className={noticeCounterStyle}>
        {isKeySet ? texts.unlimited : texts.used(requestCount, REQUEST_LIMIT)}
      </p>
    </div>
  );
}
