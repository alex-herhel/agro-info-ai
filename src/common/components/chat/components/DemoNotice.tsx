import { TOUR_TARGETS } from "@/common/constants";
import { useTexts } from "@/common/hooks/useTexts";
import type { RequestLimit } from "@/common/types";

import {
  noticeContainerStyle,
  noticeCounterStyle,
  noticePrivacyStyle,
  noticeTitleStyle,
} from "../styles";
import { CHAT_TEXTS } from "../texts";

export function DemoNotice({ requestLimit }: { requestLimit: RequestLimit | null }) {
  const texts = useTexts(CHAT_TEXTS).demo;

  return (
    <div className={noticeContainerStyle} data-tour={TOUR_TARGETS.demoNotice}>
      <p className={noticeTitleStyle}>{texts.title}</p>
      <p>{texts.about}</p>
      {requestLimit && (
        <p className={noticeCounterStyle}>{texts.left(requestLimit.left, requestLimit.total)}</p>
      )}
      <p className={noticePrivacyStyle}>{texts.privacy}</p>
    </div>
  );
}
