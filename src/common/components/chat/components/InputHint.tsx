import { useTexts } from "@/common/hooks/useTexts";

import { useInputHint } from "../hooks/useInputHint";
import { hintAnimatedStyle, hintContainerStyle, hintStaticStyle } from "../styles";
import { CHAT_TEXTS } from "../texts";

/** Decorative: screen readers get the label and the description of the input instead. */
export function InputHint({ isVisible }: { isVisible: boolean }) {
  const { form } = useTexts(CHAT_TEXTS);
  const { hintIndex, hint, showNextHint } = useInputHint();

  if (!isVisible) {
    return null;
  }

  return (
    <span className={hintContainerStyle} aria-hidden="true">
      <span key={hintIndex} className={hintAnimatedStyle} onAnimationEnd={showNextHint}>
        {hint}
      </span>
      <span className={hintStaticStyle}>{form.staticHint}</span>
    </span>
  );
}
