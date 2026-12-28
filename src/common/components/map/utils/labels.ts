import type { ExpressionSpecification, LayerSpecification, Map as MapLibreMap } from "maplibre-gl";

import type { Language } from "@/common/types";

import { NAME_FIELDS } from "../constants";

export function getNameExpression(language: Language): ExpressionSpecification {
  return [
    "coalesce",
    ...NAME_FIELDS[language].map<ExpressionSpecification>((field) => ["get", field]),
    "",
  ];
}

/** Road numbers are symbols too, but they have no name to translate. */
export function isNamedLayer(layer: LayerSpecification) {
  return layer.type === "symbol" && JSON.stringify(layer.layout?.["text-field"] ?? "").includes("name");
}

export function updateLabelLanguage(map: MapLibreMap, language: Language) {
  map
    .getStyle()
    .layers.filter(isNamedLayer)
    .forEach(({ id }) => map.setLayoutProperty(id, "text-field", getNameExpression(language)));
}
