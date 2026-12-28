import { Map as MapLibreMap, NavigationControl, setWorkerUrl } from "maplibre-gl";
import { useEffect, useRef, useState } from "react";

import type { Language } from "@/common/types";

import {
  ATTRIBUTION_OPEN_CLASS,
  MAP_STYLE_URL,
  MAP_WORKER_URL,
  MAX_ZOOM,
  OPEN_ATTRIBUTION_MIN_WIDTH,
  UKRAINE_BOUNDS,
  UKRAINE_PADDING,
} from "../constants";
import { getMapStyle } from "../utils/mapStyle";
import { updateViewLimits } from "../utils/viewLimits";

function createMap(container: HTMLElement, language: Language) {
  setWorkerUrl(MAP_WORKER_URL);

  const map = new MapLibreMap({
    container,
    bounds: UKRAINE_BOUNDS,
    fitBoundsOptions: { padding: UKRAINE_PADDING },
    maxZoom: MAX_ZOOM,
    attributionControl: { compact: true },
    doubleClickZoom: false,
    dragRotate: false,
    touchPitch: false,
  });

  map.touchZoomRotate.disableRotation();
  map.keyboard.disableRotation();
  map.addControl(new NavigationControl({ showCompass: false }), "top-right");
  map.setStyle(MAP_STYLE_URL, {
    transformStyle: (_previous, basemap) => getMapStyle(basemap, language),
  });

  return map;
}

function closeAttributionOnNarrowMap(map: MapLibreMap) {
  const container = map.getContainer();

  if (container.clientWidth < OPEN_ATTRIBUTION_MIN_WIDTH) {
    container.querySelector(`.${ATTRIBUTION_OPEN_CLASS}`)?.classList.remove(ATTRIBUTION_OPEN_CLASS);
  }
}

/** The language is only for the first labels: "useMapLanguage" changes them without a new map. */
export function useMap(language: Language) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<MapLibreMap | null>(null);
  const [hasLoadError, setHasLoadError] = useState(false);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const newMap = createMap(containerRef.current, language);

    updateViewLimits(newMap);
    newMap.on("resize", () => updateViewLimits(newMap));
    newMap.on("error", () => setHasLoadError(!newMap.isStyleLoaded()));
    newMap.once("load", () => {
      closeAttributionOnNarrowMap(newMap);
      setHasLoadError(false);
      setMap(newMap);
    });

    return () => {
      setMap(null);
      newMap.remove();
    };
  }, []);

  return { containerRef, map, hasLoadError };
}
