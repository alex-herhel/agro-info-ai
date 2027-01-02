import type { Polygon } from "geojson";
import { expect, test } from "vitest";

import type { Point } from "@/common/types";

import { getHectares, isPointInPolygon, isSelfCrossing } from "./geometry";

// A hundredth of a degree on each side.
const SQUARE: Point[] = [
  [31.5, 49.6],
  [31.51, 49.6],
  [31.51, 49.61],
  [31.5, 49.61],
];

test("a simple plot does not cross itself", () => {
  expect(isSelfCrossing(SQUARE, true)).toBe(false);
});

test("a plot in the shape of a bow tie crosses itself", () => {
  const [first, second, third, fourth] = SQUARE;

  expect(isSelfCrossing([first, third, second, fourth], true)).toBe(true);
});

test.each([
  { place: "inside", point: [1, 1], isInside: true },
  { place: "outside", point: [11, 5], isInside: false },
  { place: "in the hole", point: [5, 5], isInside: false },
])("a point $place of a polygon with a hole is found correctly", ({ point, isInside }) => {
  const polygon: Polygon = {
    type: "Polygon",
    coordinates: [
      [[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]],
      [[4, 4], [6, 4], [6, 6], [4, 6], [4, 4]],
    ],
  };

  expect(isPointInPolygon(point, polygon)).toBe(isInside);
});

test("the area of a known square is right within a tenth of a percent", () => {
  // 1111.95 m from south to north and 1111.95 * cos(49.605°) = 720.6 m from west to east.
  const expectedHectares = 80.13;

  expect(Math.abs(getHectares(SQUARE) / expectedHectares - 1)).toBeLessThan(0.001);
});
