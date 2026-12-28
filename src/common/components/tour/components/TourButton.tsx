import { useTexts } from "@/common/hooks/useTexts";

import { TOUR_BUTTON_LABEL } from "../constants";
import type { Tour } from "../hooks/useTour";
import { tourButtonStyle } from "../styles";
import { TOUR_TEXTS } from "../texts";

export function TourButton({ tour }: { tour: Tour }) {
  const texts = useTexts(TOUR_TEXTS);

  return (
    <button
      ref={tour.buttonRef}
      className={tourButtonStyle}
      type="button"
      title={texts.open}
      aria-label={texts.open}
      onClick={tour.openTour}
    >
      {TOUR_BUTTON_LABEL}
    </button>
  );
}
