import type { Position } from "geojson";

import type { Language, Point } from "@/common/types";

export type Shape = {
  kind: "empty" | "drawing" | "area" | "markers";
  points: Point[];
};

type ArcIndexes = number[];

export type TopologyPolygon =
  | { type: "Polygon"; arcs: ArcIndexes[] }
  | { type: "MultiPolygon"; arcs: ArcIndexes[][] };

/** TopoJSON: a border shared by two oblasts is stored once, so their edges always match. */
export type Topology = {
  arcs: Position[][];
  transform: { scale: Position; translate: Position };
  objects: {
    oblasts: { geometries: (TopologyPolygon & { properties: { shapeISO: string } })[] };
    ukraine: { geometries: TopologyPolygon[] };
    borders: { geometries: { arcs: ArcIndexes[] }[] };
  };
};

export type TerrainDetail = "full" | "partial" | "coarse";

export type CrossingKind = "waterBody" | "river" | "stream" | "mainRoad" | "localRoad" | "serviceRoad";

/** Rivers also have names, in every language of the interface. */
export type Crossing = { kind: CrossingKind; names?: Record<Language, string[]> };

export type TerrainCheck = {
  crossings: Crossing[];
  detail: TerrainDetail;
};

export type DrawingError = "outside" | "crossing" | "closing" | "tooFewPoints" | "tooManyPoints";

export type OblastOption = { code: string; name: string };

export type ControlName = "zoomIn" | "zoomOut" | "attribution";
