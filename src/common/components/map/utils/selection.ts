import type { Language, MapSelection, Plot } from "@/common/types";

import { OBLAST_NAMES } from "../texts";
import type { Shape } from "../types";

import { getHectares } from "./geometry";

/** An unfinished drawing is not a plot yet. */
function getPlot({ kind, points }: Shape): Plot | null {
  return kind === "area" || kind === "markers" ? { kind, points } : null;
}

export function getMapSelection(shape: Shape, oblastCode: string, language: Language): MapSelection {
  const plot = getPlot(shape);

  return {
    plot,
    hectares: plot?.kind === "area" ? getHectares(plot.points) : null,
    oblast: oblastCode ? { code: oblastCode, name: OBLAST_NAMES[language][oblastCode] } : null,
  };
}
