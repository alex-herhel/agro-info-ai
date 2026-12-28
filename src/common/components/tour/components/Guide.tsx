import { useEffect, useId, useRef, type Ref } from "react";

import { useTexts } from "@/common/hooks/useTexts";
import { Icon } from "@/common/icons/Icon";
import { buttonPrimaryStyle, buttonSecondaryStyle } from "@/common/styles";

import { MASCOT_PATH, TOUR_STEPS } from "../constants";
import type { Tour } from "../hooks/useTour";
import {
  guideBubbleStyle,
  guideCloseStyle,
  guideContainerStyle,
  guideControlsStyle,
  guideCounterStyle,
  guideMascotStyle,
  guideSideStyles,
  guideTailStyle,
  guideTextStyle,
} from "../styles";
import { TOUR_TEXTS } from "../texts";
import type { Side } from "../types";

type GuideProps = { ref: Ref<HTMLDivElement>; tour: Tour; stepIndex: number; side: Side };

export function Guide({ ref, tour, stepIndex, side }: GuideProps) {
  const texts = useTexts(TOUR_TEXTS);
  const textId = useId();
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === TOUR_STEPS.length - 1;

  // The first step has no "Back" button, so the focus must not stay on it.
  useEffect(() => {
    if (isFirstStep) {
      nextButtonRef.current?.focus();
    }
  }, [isFirstStep]);

  return (
    <div ref={ref} className={`${guideContainerStyle} ${guideSideStyles[side]}`}>
      <img className={guideMascotStyle} src={MASCOT_PATH} width={480} height={505} alt="" />
      <div className={guideBubbleStyle} role="dialog" aria-label={texts.dialog} aria-describedby={textId}>
        <span className={guideTailStyle} aria-hidden="true" />
        <p id={textId} className={guideTextStyle} aria-live="polite">
          {texts.steps[TOUR_STEPS[stepIndex]]}
        </p>
        <div className={guideControlsStyle}>
          <span className={guideCounterStyle}>{texts.counter(stepIndex + 1, TOUR_STEPS.length)}</span>
          {!isFirstStep && (
            <button className={buttonSecondaryStyle} type="button" onClick={tour.showPreviousStep}>
              {texts.back}
            </button>
          )}
          <button ref={nextButtonRef} className={buttonPrimaryStyle} type="button" onClick={tour.showNextStep}>
            {isLastStep ? texts.finish : texts.next}
          </button>
        </div>
        <button
          className={guideCloseStyle}
          type="button"
          title={texts.close}
          aria-label={texts.close}
          onClick={tour.closeTour}
        >
          <Icon name="close" />
        </button>
      </div>
    </div>
  );
}
