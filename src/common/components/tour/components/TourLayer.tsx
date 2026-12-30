import { useEscapeKey } from "@/common/hooks/useEscapeKey";

import { TOUR_STEPS } from "../constants";
import type { Tour } from "../hooks/useTour";
import { useTourPlacement } from "../hooks/useTourPlacement";
import { tourLayerStyle } from "../styles";

import { Guide } from "./Guide";
import { Spotlight } from "./Spotlight";

type TourLayerProps = { tour: Tour; stepIndex: number };

export function TourLayer({ tour, stepIndex }: TourLayerProps) {
  const { layerRef, guideRef, placement } = useTourPlacement(TOUR_STEPS[stepIndex]);

  useEscapeKey(tour.closeTour);

  return (
    <div ref={layerRef} className={tourLayerStyle}>
      {placement && <Spotlight placement={placement} />}
      <Guide ref={guideRef} tour={tour} stepIndex={stepIndex} side={placement?.guideSide ?? "bottom"} />
    </div>
  );
}
