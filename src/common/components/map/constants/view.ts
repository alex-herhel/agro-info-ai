import { BASEMAP_HOST } from "@/common/constants";
import type { Language } from "@/common/types";

import type { ControlName } from "../types";

export const MAP_STYLE_URL = `${BASEMAP_HOST}/styles/liberty`;
export const MAP_WORKER_URL = "/maplibre/maplibre-gl-worker.mjs";

export const UKRAINE_BOUNDS: [number, number, number, number] = [22.137, 44.384, 40.228, 52.38];
/** The bottom is larger, so the map sources do not cover Crimea. */
export const UKRAINE_PADDING = { top: 24, right: 24, bottom: 56, left: 24 };
export const TILE_SIZE = 512;
export const MAX_ZOOM = 18;

/** On a narrower map the open attribution would cover Crimea. The footer lists the same sources. */
export const OPEN_ATTRIBUTION_MIN_WIDTH = 640;
export const ATTRIBUTION_OPEN_CLASS = "maplibregl-compact-show";

const FLIGHT_DURATION = 1500;
export const AREA_FIT_OPTIONS = { padding: 80, maxZoom: 15, duration: FLIGHT_DURATION };
export const COUNTRY_FIT_OPTIONS = { padding: UKRAINE_PADDING, duration: FLIGHT_DURATION };
export const OBLAST_FIT_OPTIONS = { padding: 40, duration: FLIGHT_DURATION };

/**
 * In the order of preference. "name" is the local name, "name:latin" is its Latin spelling.
 * English labels skip "name", because it can be in Cyrillic.
 */
export const NAME_FIELDS: Record<Language, string[]> = {
  en: ["name:en", "name:latin"],
  uk: ["name:uk", "name", "name:latin"],
};

export const CONTROL_SELECTORS: Record<ControlName, string> = {
  zoomIn: ".maplibregl-ctrl-zoom-in",
  zoomOut: ".maplibregl-ctrl-zoom-out",
  attribution: ".maplibregl-ctrl-attrib-button",
};

/** The keys that open the oblast list. */
export const OPEN_KEYS = ["ArrowDown", "ArrowUp", "Enter", " "];
