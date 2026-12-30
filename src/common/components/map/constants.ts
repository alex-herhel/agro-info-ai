import type { Position } from "geojson";
import type { StyleSpecification } from "maplibre-gl";

import { BASEMAP_HOST, SATELLITE_HOST } from "@/common/constants";
import type { Language } from "@/common/types";

import type { ControlName, CrossingKind, Shape } from "./types";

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

export const POINT_HIT_RADIUS = 12;
export const MIN_AREA_POINTS = 3;
export const MAX_AREA_POINTS = 1000;
export const MIN_AREA_HECTARES = 0.01;
export const EARTH_RADIUS_METERS = 6371008.8;
export const SQUARE_METERS_IN_HECTARE = 10_000;

export const EMPTY_SHAPE: Shape = { kind: "empty", points: [] };

export const BASEMAP_SOURCE = "openmaptiles";
export const SOURCE_IDS = {
  satellite: "satellite",
  countryMask: "country-mask",
  oblastBorders: "oblast-borders",
  oblastLabels: "oblast-labels",
  oblastMask: "oblast-mask",
  oblastOutline: "oblast-outline",
  shape: "shape",
  preview: "preview",
};
export const LAYER_IDS = { satellite: "satellite", sea: "sea" };

/** These layers can show Crimea as disputed or as a separate state. */
export const HIDDEN_BASEMAP_LAYERS = ["boundary_disputed", "boundary_3", "label_state"];
export const COUNTRY_BORDER_LAYER = "boundary_2";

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

export const EMPTY_COLLECTION = { type: "FeatureCollection" as const, features: [] };

export const BOUNDARY_ATTRIBUTION =
  'Boundaries: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap contributors</a>, ODbL';

/**
 * With other options MapLibre draws some coastal mask tiles wrong, as a grey rectangle over the land.
 * Tiles of zoom 10 are precise to about three metres, so the mask can leave the outline only at the closest zooms.
 */
export const MASK_TILE_OPTIONS = { buffer: 0, maxzoom: 10, tolerance: 0 };

export const EXTRA_SOURCES: StyleSpecification["sources"] = {
  [SOURCE_IDS.satellite]: {
    type: "raster",
    tiles: [`${SATELLITE_HOST}/wmts/1.0.0/s2cloudless-2020_3857/default/g/{z}/{y}/{x}.jpg`],
    tileSize: 256,
    maxzoom: 14,
    attribution:
      '<a href="https://s2maps.eu" target="_blank" rel="noreferrer">Sentinel-2 cloudless 2020</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2020), <a href="https://maps.eox.at/" target="_blank" rel="noreferrer">EOX::Maps</a>, <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noreferrer">CC BY-NC-SA 4.0</a>',
  },
  [SOURCE_IDS.oblastMask]: { type: "geojson", data: EMPTY_COLLECTION, ...MASK_TILE_OPTIONS },
  [SOURCE_IDS.oblastOutline]: { type: "geojson", data: EMPTY_COLLECTION },
  [SOURCE_IDS.shape]: { type: "geojson", data: EMPTY_COLLECTION },
  [SOURCE_IDS.preview]: { type: "geojson", data: EMPTY_COLLECTION },
};

export const SATELLITE_LAYER: StyleSpecification["layers"][number] = {
  id: LAYER_IDS.satellite,
  type: "raster",
  source: SOURCE_IDS.satellite,
  layout: { visibility: "none" },
};

const AREA_COLOR = "#d9480f";

export const COUNTRY_LAYERS: StyleSpecification["layers"] = [
  {
    id: "country-mask",
    type: "fill",
    source: SOURCE_IDS.countryMask,
    paint: { "fill-color": "#9ca3af", "fill-opacity": 0.35, "fill-antialias": false },
  },
  {
    id: "oblast-borders",
    type: "line",
    source: SOURCE_IDS.oblastBorders,
    paint: {
      "line-color": "#a3a3a3",
      "line-width": ["interpolate", ["linear"], ["zoom"], 5, 1, 11, 2],
      "line-dasharray": [2, 1.5],
    },
  },
  {
    // Covers the mask over the sea, so the sea has one clean colour.
    id: LAYER_IDS.sea,
    type: "fill",
    source: BASEMAP_SOURCE,
    "source-layer": "water",
    filter: ["==", ["get", "class"], "ocean"],
    paint: { "fill-color": "#9db4e3" },
  },
];

export const OBLAST_LABEL_LAYER: StyleSpecification["layers"][number] = {
  id: "oblast-labels",
  type: "symbol",
  source: SOURCE_IDS.oblastLabels,
  minzoom: 5,
  maxzoom: 9,
  layout: {
    "text-font": ["Noto Sans Italic"],
    "text-letter-spacing": 0.15,
    "text-max-width": 9,
    "text-size": ["interpolate", ["linear"], ["zoom"], 5, 10, 8, 14],
    "text-transform": "uppercase",
    "text-variable-anchor": ["center", "top", "bottom", "left", "right"],
    "text-radial-offset": 1,
  },
  paint: { "text-color": "#404040", "text-halo-color": "#ffffff", "text-halo-width": 1 },
};

export const OVERLAY_LAYERS: StyleSpecification["layers"] = [
  {
    id: "oblast-mask",
    type: "fill",
    source: SOURCE_IDS.oblastMask,
    paint: { "fill-color": "#111827", "fill-opacity": 0.5, "fill-antialias": false },
  },
  {
    id: "oblast-outline",
    type: "line",
    source: SOURCE_IDS.oblastOutline,
    paint: { "line-color": "#c92a2a", "line-width": 2.5, "line-dasharray": [3, 2] },
  },
  {
    id: "shape-fill",
    type: "fill",
    source: SOURCE_IDS.shape,
    filter: ["==", ["geometry-type"], "Polygon"],
    paint: { "fill-color": AREA_COLOR, "fill-opacity": 0.25 },
  },
  {
    id: "shape-line",
    type: "line",
    source: SOURCE_IDS.shape,
    filter: ["!=", ["geometry-type"], "Point"],
    paint: { "line-color": AREA_COLOR, "line-width": 2.5 },
  },
  {
    id: "preview-line",
    type: "line",
    source: SOURCE_IDS.preview,
    paint: { "line-color": AREA_COLOR, "line-width": 2, "line-dasharray": [2, 2] },
  },
  {
    id: "shape-points",
    type: "circle",
    source: SOURCE_IDS.shape,
    filter: ["==", ["geometry-type"], "Point"],
    paint: {
      "circle-color": "#ffffff",
      "circle-radius": ["case", ["get", "isFirst"], 7, 5],
      "circle-stroke-color": AREA_COLOR,
      "circle-stroke-width": 2.5,
    },
  },
];

export const WORLD_RING: Position[] = [
  [-180, -85],
  [180, -85],
  [180, 85],
  [-180, 85],
  [-180, -85],
];

export const FULL_DETAIL_ZOOM = 14;
export const PARTIAL_DETAIL_ZOOM = 12;
export const MAX_RIVER_NAMES = 3;

export const ROAD_KINDS: Record<string, CrossingKind> = {
  motorway: "mainRoad",
  trunk: "mainRoad",
  primary: "mainRoad",
  secondary: "mainRoad",
  tertiary: "mainRoad",
  minor: "localRoad",
  service: "serviceRoad",
  track: "serviceRoad",
};

export const OPEN_KEYS = ["ArrowDown", "ArrowUp", "Enter", " "];
