import { useEffect, useRef, useState } from "react";

import { TOUR_COOKIE, TOUR_COOKIE_ATTRIBUTES, TOUR_STEPS } from "../constants";

function isTourSeen() {
  return document.cookie.split("; ").includes(TOUR_COOKIE);
}

export type Tour = ReturnType<typeof useTour>;

export function useTour() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [stepIndex, setStepIndex] = useState<number | null>(null);

  function openTour() {
    setStepIndex(0);
  }

  function closeTour() {
    setStepIndex(null);
    buttonRef.current?.focus();
  }

  function showPreviousStep() {
    setStepIndex((index) => (index === null ? null : Math.max(index - 1, 0)));
  }

  function showNextStep() {
    if (stepIndex === TOUR_STEPS.length - 1) {
      closeTour();
    } else {
      setStepIndex((index) => (index === null ? null : Math.min(index + 1, TOUR_STEPS.length - 1)));
    }
  }

  useEffect(() => {
    if (!isTourSeen()) {
      document.cookie = `${TOUR_COOKIE}; ${TOUR_COOKIE_ATTRIBUTES}`;
      openTour();
    }
  }, []);

  return { buttonRef, stepIndex, openTour, closeTour, showPreviousStep, showNextStep };
}
