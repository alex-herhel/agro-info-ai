import type { OblastCode, Selection } from "@/common/types";

import type { Shape } from "../types";

/** A finished plot comes before the oblast. An unfinished drawing is not a plot. */
export function getSelection(shape: Shape, oblastCode: string): Selection {
  if (shape.kind === "area") {
    return { kind: "plot", points: shape.points };
  }

  return oblastCode ? { kind: "oblast", code: oblastCode as OblastCode } : null;
}
