import type { Feature, MultiLineString, MultiPolygon } from "geojson";

import boundariesData from "../data/boundaries.json";
import type { Topology } from "../types";
import { getArcLines, getJoinedLine, getMultiPolygon } from "../utils/topology";

type OblastFeature = Feature<MultiPolygon, { shapeISO: string }>;

const TOPOLOGY = boundariesData as unknown as Topology;
const ARC_LINES = getArcLines(TOPOLOGY);

export const UKRAINE = getMultiPolygon(ARC_LINES, TOPOLOGY.objects.ukraine.geometries[0]);

export const OBLAST_BORDERS: MultiLineString = {
  type: "MultiLineString",
  coordinates: TOPOLOGY.objects.borders.geometries[0].arcs.map((line) => getJoinedLine(ARC_LINES, line)),
};

export const OBLASTS = TOPOLOGY.objects.oblasts.geometries.map<OblastFeature>((geometry) => ({
  type: "Feature",
  properties: geometry.properties,
  geometry: getMultiPolygon(ARC_LINES, geometry),
}));
