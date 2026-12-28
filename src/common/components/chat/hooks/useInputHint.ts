import { useState } from "react";

import { useTexts } from "@/common/hooks/useTexts";

import { CHAT_TEXTS } from "../texts";

export function useInputHint() {
  const { hints } = useTexts(CHAT_TEXTS).form;
  const [hintIndex, setHintIndex] = useState(0);

  function showNextHint() {
    setHintIndex((index) => (index + 1) % hints.length);
  }

  return { hintIndex, hint: hints[hintIndex], showNextHint };
}
