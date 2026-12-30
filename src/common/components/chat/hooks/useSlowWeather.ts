import { useEffect, useState } from "react";

import { SLOW_WEATHER_DELAY } from "../constants";
import type { WaitingStage } from "../types";

/** Says when the weather step has lasted longer than usual. */
export function useSlowWeather(waitingStage: WaitingStage | null) {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    if (waitingStage !== "fetch_weather") {
      return;
    }

    const timer = setTimeout(() => setIsSlow(true), SLOW_WEATHER_DELAY);

    return () => {
      clearTimeout(timer);
      setIsSlow(false);
    };
  }, [waitingStage]);

  return isSlow;
}
