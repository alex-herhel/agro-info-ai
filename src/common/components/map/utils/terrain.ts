import type { Geometry } from "geojson";
import type { GeoJSONFeature, Map as MapLibreMap } from "maplibre-gl";

import type { Language } from "@/common/types";

import {
  BASEMAP_SOURCE,
  FULL_DETAIL_ZOOM,
  NAME_FIELDS,
  PARTIAL_DETAIL_ZOOM,
  ROAD_KINDS,
} from "../constants";
import type { Crossing, Shape, TerrainCheck, TerrainDetail } from "../types";

import { getClosedLine, getLines, getPolygon, isLineCrossing, isPointInPolygon } from "./geometry";

function isShapeCrossing({ kind, points }: Shape, geometry: Geometry) {
  const isClosed = kind === "area";
  const shapeLine = isClosed ? getClosedLine(points) : points;
  const lines = getLines(geometry);
  const isPolygon = geometry.type === "Polygon" || geometry.type === "MultiPolygon";

  return (
    lines.some((line) => isLineCrossing(shapeLine, line)) ||
    (isClosed && lines.some((line) => isPointInPolygon(line[0], getPolygon(points)))) ||
    (isPolygon && isPointInPolygon(points[0], geometry))
  );
}

function getCrossedFeatures(map: MapLibreMap, shape: Shape, sourceLayer: string) {
  return map
    .querySourceFeatures(BASEMAP_SOURCE, { sourceLayer })
    .filter(({ properties }) => properties.brunnel !== "tunnel")
    .filter(({ geometry }) => isShapeCrossing(shape, geometry));
}

function getUniqueValues<Value>(values: Value[]) {
  return [...new Set(values)];
}

function getRiverNames(rivers: GeoJSONFeature[], language: Language) {
  const names = rivers.map(({ properties }) =>
    NAME_FIELDS[language].map((field) => properties[field]).find(Boolean),
  );

  return getUniqueValues<string>(names.filter(Boolean));
}

function getWaterwayCrossings(waterways: GeoJSONFeature[]): Crossing[] {
  const rivers = waterways.filter(({ properties }) => properties.class === "river");
  const hasOther = rivers.length < waterways.length;
  const names = { en: getRiverNames(rivers, "en"), uk: getRiverNames(rivers, "uk") };

  return [
    ...(rivers.length > 0 ? [{ kind: "river" as const, names }] : []),
    ...(hasOther ? [{ kind: "stream" as const }] : []),
  ];
}

function getRoadCrossings(roads: GeoJSONFeature[]): Crossing[] {
  const kinds = roads.map(({ properties }) => ROAD_KINDS[properties.class]).filter(Boolean);

  return getUniqueValues(kinds).map((kind) => ({ kind }));
}

function getTerrainDetail(zoom: number): TerrainDetail {
  if (zoom >= FULL_DETAIL_ZOOM) {
    return "full";
  }

  return zoom >= PARTIAL_DETAIL_ZOOM ? "partial" : "coarse";
}

export function getTerrainCheck(map: MapLibreMap, shape: Shape): TerrainCheck {
  const hasWaterBody = getCrossedFeatures(map, shape, "water").length > 0;

  return {
    crossings: [
      ...(hasWaterBody ? [{ kind: "waterBody" as const }] : []),
      ...getWaterwayCrossings(getCrossedFeatures(map, shape, "waterway")),
      ...getRoadCrossings(getCrossedFeatures(map, shape, "transportation")),
    ],
    detail: getTerrainDetail(map.getZoom()),
  };
}
