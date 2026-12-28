import type { Map as MapLibreMap } from "maplibre-gl";
import { useEffect, useState } from "react";

import { LAYER_IDS } from "../constants";
import { updateLayerVisibility } from "../utils/mapSource";

export function useSatellite(map: MapLibreMap | null) {
  const [isSatellite, setIsSatellite] = useState(false);

  useEffect(() => {
    if (map) {
      updateLayerVisibility(map, LAYER_IDS.satellite, isSatellite);
      updateLayerVisibility(map, LAYER_IDS.sea, !isSatellite);
    }
  }, [map, isSatellite]);

  function toggleSatellite() {
    setIsSatellite((isVisible) => !isVisible);
  }

  return { isSatellite, toggleSatellite };
}
