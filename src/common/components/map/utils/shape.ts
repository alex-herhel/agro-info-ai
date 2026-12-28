import type { Feature, FeatureCollection, Geometry } from "geojson";

import type { Shape } from "../types";

import { getPolygon } from "./geometry";

function getFeature(geometry: Geometry, properties = {}): Feature {
  return { type: "Feature", properties, geometry };
}

function getOutline({ kind, points }: Shape): Feature[] {
  if (kind === "area") {
    return [getFeature(getPolygon(points))];
  }

  if (kind === "drawing" && points.length > 1) {
    return [getFeature({ type: "LineString", coordinates: points })];
  }

  return [];
}

export function getShapeFeatures(shape: Shape): FeatureCollection {
  const points = shape.points.map((coordinates, index) =>
    getFeature({ type: "Point", coordinates }, { isFirst: shape.kind === "drawing" && index === 0 }),
  );

  return { type: "FeatureCollection", features: [...getOutline(shape), ...points] };
}
