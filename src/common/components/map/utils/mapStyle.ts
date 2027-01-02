import type { LayerSpecification, StyleSpecification } from "maplibre-gl";

import type { Language } from "@/common/types";

import {
  BOUNDARY_ATTRIBUTION,
  COUNTRY_BORDER_LAYER,
  COUNTRY_LAYERS,
  EXTRA_SOURCES,
  HIDDEN_BASEMAP_LAYERS,
  MASK_TILE_OPTIONS,
  OBLAST_BORDERS,
  OBLAST_LABEL_LAYER,
  OVERLAY_LAYERS,
  SATELLITE_LAYER,
  SOURCE_IDS,
} from "../constants";

import { getOblastLabels } from "./boundaries";
import { getNameExpression, isNamedLayer } from "./labels";
import { getCountryMask } from "./mask";

function getBoundarySources(): StyleSpecification["sources"] {
  return {
    [SOURCE_IDS.countryMask]: {
      type: "geojson",
      data: getCountryMask(),
      ...MASK_TILE_OPTIONS,
    },
    [SOURCE_IDS.oblastBorders]: {
      type: "geojson",
      data: OBLAST_BORDERS,
      attribution: BOUNDARY_ATTRIBUTION,
    },
    [SOURCE_IDS.oblastLabels]: { type: "geojson", data: getOblastLabels() },
  };
}

function getNamedLayer(layer: LayerSpecification, language: Language) {
  return {
    ...layer,
    layout: { ...layer.layout, "text-field": getNameExpression(language) },
  } as LayerSpecification;
}

/** The satellite layer covers the ground, the borders and labels stay readable above it. */
export function getMapStyle(basemap: StyleSpecification, language: Language) {
  const layers = basemap.layers.filter(({ id }) => !HIDDEN_BASEMAP_LAYERS.includes(id));
  const countryBorder = layers.filter(({ id }) => id === COUNTRY_BORDER_LAYER);
  const labelLayers = layers
    .filter(({ type }) => type === "symbol")
    .map((layer) => (isNamedLayer(layer) ? getNamedLayer(layer, language) : layer));
  const groundLayers = layers.filter(({ id, type }) => type !== "symbol" && id !== COUNTRY_BORDER_LAYER);

  return {
    ...basemap,
    sources: { ...basemap.sources, ...EXTRA_SOURCES, ...getBoundarySources() },
    layers: [
      ...groundLayers,
      SATELLITE_LAYER,
      ...COUNTRY_LAYERS,
      ...countryBorder,
      getNamedLayer(OBLAST_LABEL_LAYER, language),
      ...labelLayers,
      ...OVERLAY_LAYERS,
    ],
  };
}
