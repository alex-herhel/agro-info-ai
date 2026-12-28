import type { Feature, FeatureCollection, MultiLineString, MultiPolygon, Point as PointGeometry } from "geojson";

import type { Point } from "@/common/types";

import boundariesData from "../data/boundaries.json";
import oblastLabelPoints from "../data/oblast-label-points.json";
import { OBLAST_NAMES } from "../texts";
import type { Topology } from "../types";

import { isPointInPolygon } from "./geometry";
import { getArcLines, getJoinedLine, getMultiPolygon } from "./topology";

type OblastFeature = Feature<MultiPolygon, { shapeISO: string }>;

const TOPOLOGY = boundariesData as unknown as Topology;
const ARC_LINES = getArcLines(TOPOLOGY);

export const UKRAINE = getMultiPolygon(ARC_LINES, TOPOLOGY.objects.ukraine.geometries[0]);

export const OBLAST_BORDERS: MultiLineString = {
  type: "MultiLineString",
  coordinates: TOPOLOGY.objects.borders.geometries[0].arcs.map((line) => getJoinedLine(ARC_LINES, line)),
};

const OBLASTS = TOPOLOGY.objects.oblasts.geometries.map<OblastFeature>((geometry) => ({
  type: "Feature",
  properties: geometry.properties,
  geometry: getMultiPolygon(ARC_LINES, geometry),
}));

export function getOblast(code: string) {
  return OBLASTS.find(({ properties }) => properties.shapeISO === code) ?? null;
}

export function getOtherOblasts(code: string) {
  return OBLASTS.filter(({ properties }) => properties.shapeISO !== code);
}

/** The names are in the same fields as in the map tiles, so all labels change the language together. */
export function getOblastLabels(): FeatureCollection<PointGeometry> {
  const features = Object.entries(oblastLabelPoints).map<Feature<PointGeometry>>(([code, coordinates]) => ({
    type: "Feature",
    properties: { "name:en": OBLAST_NAMES.en[code], "name:uk": OBLAST_NAMES.uk[code] },
    geometry: { type: "Point", coordinates },
  }));

  return { type: "FeatureCollection", features };
}

export function isInUkraine(point: Point) {
  return isPointInPolygon(point, UKRAINE);
}
