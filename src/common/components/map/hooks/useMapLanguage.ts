import type { Map as MapLibreMap } from "maplibre-gl";
import { useEffect } from "react";

import type { Language } from "@/common/types";

import { updateLabelLanguage } from "../utils/labels";
import { updateControlLanguage } from "../utils/mapControls";

export function useMapLanguage(map: MapLibreMap | null, language: Language) {
  useEffect(() => {
    if (map) {
      updateLabelLanguage(map, language);
      updateControlLanguage(map, language);
    }
  }, [map, language]);
}
