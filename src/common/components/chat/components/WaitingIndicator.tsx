import { useTexts } from "@/common/hooks/useTexts";

import {
  waitingContainerStyle,
  waitingDotsStyle,
  waitingFirstDotStyle,
  waitingSecondDotStyle,
  waitingThirdDotStyle,
} from "../styles";
import { CHAT_TEXTS } from "../texts";
import type { WaitingStage } from "../types";

/** The dots are decorative: the message list is a live region, so screen readers get the word. */
export function WaitingIndicator({ waitingStage }: { waitingStage: WaitingStage }) {
  const { waiting } = useTexts(CHAT_TEXTS);

  return (
    <div className={waitingContainerStyle}>
      <span className={waitingDotsStyle} aria-hidden="true">
        <span className={waitingFirstDotStyle} />
        <span className={waitingSecondDotStyle} />
        <span className={waitingThirdDotStyle} />
      </span>
      <span>{waiting[waitingStage]}</span>
    </div>
  );
}
