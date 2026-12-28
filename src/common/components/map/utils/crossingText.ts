import type { Language } from "@/common/types";

import { MAX_RIVER_NAMES } from "../constants";
import { MAP_TEXTS } from "../texts";
import type { Crossing } from "../types";

export function getCrossingText({ kind, names }: Crossing, language: Language) {
  const { crossings, moreRivers } = MAP_TEXTS[language];
  const riverNames = names?.[language] ?? [];
  const hiddenCount = riverNames.length - MAX_RIVER_NAMES;
  const visibleNames = riverNames.slice(0, MAX_RIVER_NAMES).join(", ");

  if (riverNames.length === 0) {
    return crossings[kind];
  }

  return `${crossings[kind]} (${visibleNames}${hiddenCount > 0 ? ` ${moreRivers(hiddenCount)}` : ""})`;
}
