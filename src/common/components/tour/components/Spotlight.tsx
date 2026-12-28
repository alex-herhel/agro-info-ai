import { tourShadeStyle, tourSpotlightStyle } from "../styles";
import type { Placement } from "../types";
import { getShades } from "../utils/placement";

import { PointingHand } from "./PointingHand";

export function Spotlight({ placement }: { placement: Placement }) {
  return (
    // A click here does nothing and leaves the keyboard focus in the bubble.
    <div className={tourSpotlightStyle} aria-hidden="true" onMouseDown={(event) => event.preventDefault()}>
      {getShades(placement).map((shade, index) => (
        <div key={index} className={tourShadeStyle} style={shade} />
      ))}
      {placement.hand && <PointingHand hand={placement.hand} />}
    </div>
  );
}
