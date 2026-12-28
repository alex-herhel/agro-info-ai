import type { Map as MapLibreMap } from "maplibre-gl";
import { useEffect, useState } from "react";

import {
  COUNTRY_FIT_OPTIONS,
  EMPTY_COLLECTION,
  OBLAST_FIT_OPTIONS,
  SOURCE_IDS,
  UKRAINE_BOUNDS,
} from "../constants";
import { getOblast } from "../utils/boundaries";
import { getBounds } from "../utils/geometry";
import { updateSource } from "../utils/mapSource";
import { getOblastMask } from "../utils/mask";

export function useOblast(map: MapLibreMap | null) {
  const [oblastCode, setOblastCode] = useState("");

  useEffect(() => {
    if (!map) {
      return;
    }

    const oblast = getOblast(oblastCode);

    updateSource(map, SOURCE_IDS.oblastMask, oblast ? getOblastMask(oblastCode) : EMPTY_COLLECTION);
    updateSource(map, SOURCE_IDS.oblastOutline, oblast ?? EMPTY_COLLECTION);
  }, [map, oblastCode]);

  function selectOblast(code: string) {
    const oblast = getOblast(code);

    setOblastCode(code);

    if (oblast) {
      map?.fitBounds(getBounds(oblast.geometry), OBLAST_FIT_OPTIONS);
    } else {
      map?.fitBounds(UKRAINE_BOUNDS, COUNTRY_FIT_OPTIONS);
    }
  }

  function clearOblast() {
    setOblastCode("");
  }

  return { oblastCode, selectOblast, clearOblast };
}
