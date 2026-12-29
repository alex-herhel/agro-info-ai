import type { TOUR_TARGETS } from "../constants";

/** Longitude first, as in GeoJSON. */
export type Point = [longitude: number, latitude: number];

/** An "area" is a closed plot. "markers" are one or two separate points, not a plot. */
export type Plot = { kind: "area" | "markers"; points: Point[] };

/** The name is in the language of the interface. */
export type Oblast = { code: string; name: string };

/** What is selected on the map. The plot and the oblast do not depend on each other. */
export type MapSelection = {
  plot: Plot | null;
  /** Only for a plot of the kind "area". */
  hectares: number | null;
  oblast: Oblast | null;
};

export type CoordinatesResult =
  | { status: "area"; plot: Plot; hectares: number }
  | { status: "markers"; plot: Plot }
  | { status: "outside" | "invalid" };

export type Language = "uk" | "en";

export type TourTarget = keyof typeof TOUR_TARGETS;
