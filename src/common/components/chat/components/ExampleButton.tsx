import { useTexts } from "@/common/hooks/useTexts";

import { exampleButtonStyle } from "../styles";
import { CHAT_TEXTS } from "../texts";

type ExampleButtonProps = { isDisabled: boolean; showExample: () => void };

export function ExampleButton({ isDisabled, showExample }: ExampleButtonProps) {
  const texts = useTexts(CHAT_TEXTS).example;

  return (
    <button
      className={exampleButtonStyle}
      type="button"
      disabled={isDisabled}
      onClick={showExample}
    >
      {texts.show}
    </button>
  );
}
