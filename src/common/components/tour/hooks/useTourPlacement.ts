import { useLayoutEffect, useRef, useState } from "react";

import { TOUR_TARGETS } from "@/common/constants";
import { useLanguage } from "@/common/hooks/useLanguage";

import type { Placement, TourStep } from "../types";
import { getPlacement } from "../utils/placement";

function getTarget(step: TourStep) {
  return step === "welcome" ? null : document.querySelector(`[data-tour="${TOUR_TARGETS[step]}"]`);
}

export function useTourPlacement(step: TourStep) {
  const { language } = useLanguage();
  const layerRef = useRef<HTMLDivElement>(null);
  const guideRef = useRef<HTMLDivElement>(null);
  const [placement, setPlacement] = useState<Placement | null>(null);

  // The language is a dependency because it moves the targets even when their size stays the same.
  useLayoutEffect(() => {
    const layer = layerRef.current;
    const guide = guideRef.current;

    if (!layer || !guide) {
      return;
    }

    const target = getTarget(step);
    const elements = { layer, guide, target };

    function updatePlacement() {
      setPlacement(getPlacement(elements));
    }

    function showTarget() {
      target?.scrollIntoView({ block: "start" });
      updatePlacement();
    }

    showTarget();

    const observer = new ResizeObserver(showTarget);

    [layer, guide, target].forEach((element) => element && observer.observe(element));
    document.addEventListener("scroll", updatePlacement, true);

    return () => {
      observer.disconnect();
      document.removeEventListener("scroll", updatePlacement, true);
    };
  }, [step, language]);

  return { layerRef, guideRef, placement };
}
