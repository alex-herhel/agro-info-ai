import type { MultiPolygon, Position } from "geojson";

import type { Topology, TopologyPolygon } from "../types";

/** The file keeps each point as a step from the previous one, in small whole numbers. */
function getArcLine(steps: Position[], { scale, translate }: Topology["transform"]): Position[] {
  let x = 0;
  let y = 0;

  return steps.map(([stepX, stepY]) => {
    x += stepX;
    y += stepY;

    return [x * scale[0] + translate[0], y * scale[1] + translate[1]];
  });
}

export function getArcLines({ arcs, transform }: Topology) {
  return arcs.map((steps) => getArcLine(steps, transform));
}

/** Neighbouring arcs share a point. A negative index means that the arc goes backwards. */
export function getJoinedLine(arcLines: Position[][], arcIndexes: number[]) {
  return arcIndexes.flatMap((arcIndex, order) => {
    const line = arcIndex < 0 ? arcLines[~arcIndex].toReversed() : arcLines[arcIndex];

    return order === 0 ? line : line.slice(1);
  });
}

export function getMultiPolygon(arcLines: Position[][], geometry: TopologyPolygon): MultiPolygon {
  const polygons = geometry.type === "Polygon" ? [geometry.arcs] : geometry.arcs;

  return {
    type: "MultiPolygon",
    coordinates: polygons.map((rings) => rings.map((ring) => getJoinedLine(arcLines, ring))),
  };
}
