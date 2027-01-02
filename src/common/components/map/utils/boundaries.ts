import type { Feature, FeatureCollection, Point as PointGeometry } from "geojson";

import type { Point } from "@/common/types";

import { OBLASTS, UKRAINE } from "../constants";
import oblastLabelPoints from "../data/oblast-label-points.json";
import { OBLAST_NAMES } from "../texts";

import { isPointInPolygon } from "./geometry";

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
