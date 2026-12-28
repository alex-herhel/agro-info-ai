import { HandIcon } from "@/common/icons/HandIcon";

import { handIconStyle, handPlaceStyle, handPointingDownStyle } from "../styles";
import type { Hand } from "../types";

export function PointingHand({ hand: { left, top, isPointingDown } }: { hand: Hand }) {
  return (
    <div className={handPlaceStyle} style={{ left, top }}>
      <div className={isPointingDown ? handPointingDownStyle : undefined}>
        <HandIcon className={handIconStyle} />
      </div>
    </div>
  );
}
