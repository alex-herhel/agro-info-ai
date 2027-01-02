import type { Geometry, MultiPolygon, Polygon, Position } from "geojson";

import type { Point } from "@/common/types";

import {
  EARTH_RADIUS_METERS,
  MIN_AREA_HECTARES,
  MIN_AREA_POINTS,
  SQUARE_METERS_IN_HECTARE,
} from "../constants";

type Segment = [Position, Position];

function getRadians(degrees: number) {
  return (degrees * Math.PI) / 180;
}

function getSegments(line: Position[]): Segment[] {
  return line.slice(1).map((end, index) => [line[index], end]);
}

export function getClosedLine(points: Point[]) {
  return [...points, points[0]];
}

export function getPolygon(points: Point[]): Polygon {
  return { type: "Polygon", coordinates: [getClosedLine(points)] };
}

export function getLines(geometry: Geometry): Position[][] {
  switch (geometry.type) {
    case "LineString":
      return [geometry.coordinates];
    case "MultiLineString":
    case "Polygon":
      return geometry.coordinates;
    case "MultiPolygon":
      return geometry.coordinates.flat();
    default:
      return [];
  }
}

/** Positive and negative results mean that the point is on different sides of the segment. */
function getSide([start, end]: Segment, point: Position) {
  return Math.sign(
    (end[0] - start[0]) * (point[1] - start[1]) - (end[1] - start[1]) * (point[0] - start[0]),
  );
}

function isInSegmentBox([start, end]: Segment, point: Position) {
  return [0, 1].every(
    (axis) =>
      point[axis] >= Math.min(start[axis], end[axis]) && point[axis] <= Math.max(start[axis], end[axis]),
  );
}

function isTouching(segment: Segment, point: Position) {
  return getSide(segment, point) === 0 && isInSegmentBox(segment, point);
}

function isSegmentCrossing(first: Segment, second: Segment) {
  const isSecondSplit = getSide(first, second[0]) * getSide(first, second[1]) < 0;
  const isFirstSplit = getSide(second, first[0]) * getSide(second, first[1]) < 0;

  return (
    (isSecondSplit && isFirstSplit) ||
    second.some((point) => isTouching(first, point)) ||
    first.some((point) => isTouching(second, point))
  );
}

export function isLineCrossing(first: Position[], second: Position[]) {
  const secondSegments = getSegments(second);

  return getSegments(first).some((segment) =>
    secondSegments.some((otherSegment) => isSegmentCrossing(segment, otherSegment)),
  );
}

/** Ray casting: a line drawn from the point to the right crosses the border an odd number of times if the point is inside. */
export function isPointInPolygon([x, y]: Position, geometry: Polygon | MultiPolygon) {
  const crossedSegments = getLines(geometry)
    .flatMap(getSegments)
    .filter(([start, end]) => {
      const isAtPointHeight = start[1] > y !== end[1] > y;

      return isAtPointHeight && x < ((end[0] - start[0]) * (y - start[1])) / (end[1] - start[1]) + start[0];
    });

  return crossedSegments.length % 2 === 1;
}

/** Neighbouring segments share a point, so only the others are compared. */
export function isSelfCrossing(points: Point[], isClosed: boolean) {
  const segments = getSegments(isClosed ? getClosedLine(points) : points);

  return segments.some((segment, index) =>
    segments.slice(index + 2).some((otherSegment, offset) => {
      const isLastNextToFirst = isClosed && index === 0 && offset + 2 === segments.length - 1;

      return !isLastNextToFirst && isSegmentCrossing(segment, otherSegment);
    }),
  );
}

/** The area on a sphere: the sum of the strips between each side of the plot and a parallel of latitude. */
export function getHectares(points: Point[]) {
  const sum = getSegments(getClosedLine(points)).reduce(
    (total, [start, end]) =>
      total +
      getRadians(end[0] - start[0]) *
        (2 + Math.sin(getRadians(start[1])) + Math.sin(getRadians(end[1]))),
    0,
  );
  const squareMeters = Math.abs((sum * EARTH_RADIUS_METERS ** 2) / 2);

  return squareMeters / SQUARE_METERS_IN_HECTARE;
}

export function isValidArea(points: Point[]) {
  return (
    points.length >= MIN_AREA_POINTS &&
    !isSelfCrossing(points, true) &&
    getHectares(points) >= MIN_AREA_HECTARES
  );
}

export function getBounds(geometry: Geometry): [number, number, number, number] {
  const positions = geometry.type === "MultiPoint" ? geometry.coordinates : getLines(geometry).flat();
  const longitudes = positions.map(([longitude]) => longitude);
  const latitudes = positions.map(([, latitude]) => latitude);

  return [Math.min(...longitudes), Math.min(...latitudes), Math.max(...longitudes), Math.max(...latitudes)];
}
