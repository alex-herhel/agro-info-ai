import { useTexts } from "@/common/hooks/useTexts";

import {
  waitingContainerStyle,
  waitingDotsStyle,
  waitingFirstDotStyle,
  waitingSecondDotStyle,
  waitingSlowStyle,
  waitingThirdDotStyle,
} from "../styles";
import { CHAT_TEXTS } from "../texts";
import type { WaitingStage } from "../types";

type WaitingIndicatorProps = { waitingStage: WaitingStage; isWeatherSlow: boolean };

/** The dots are decorative: the message list is a live region, so screen readers get the word. */
export function WaitingIndicator({ waitingStage, isWeatherSlow }: WaitingIndicatorProps) {
  const { waiting, slowWeather } = useTexts(CHAT_TEXTS);

  return (
    <>
      <div className={waitingContainerStyle}>
        <span className={waitingDotsStyle} aria-hidden="true">
          <span className={waitingFirstDotStyle} />
          <span className={waitingSecondDotStyle} />
          <span className={waitingThirdDotStyle} />
        </span>
        <span>{waiting[waitingStage]}</span>
      </div>
      {isWeatherSlow && <p className={waitingSlowStyle}>{slowWeather}</p>}
    </>
  );
}
