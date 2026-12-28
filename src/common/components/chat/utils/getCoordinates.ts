import type { Point } from "@/common/types";

import { COORDINATE_PAIR } from "../constants";

/** People write latitude first, the map needs longitude first. */
export function getCoordinates(text: string): Point[] {
  return [...text.matchAll(COORDINATE_PAIR)].map(([, latitude, longitude]) => [
    Number(longitude),
    Number(latitude),
  ]);
}
