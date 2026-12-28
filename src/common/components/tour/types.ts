import type { TourTarget } from "@/common/types";

export type TourStep = "welcome" | TourTarget;

export type Side = "top" | "bottom";

/** In pixels from the top left corner of the work area. */
export type Rect = { left: number; top: number; width: number; height: number };

export type Hand = { left: number; top: number; isPointingDown: boolean };

export type Placement = {
  area: Rect;
  spotlight: Rect | null;
  guideSide: Side;
  hand: Hand | null;
};
