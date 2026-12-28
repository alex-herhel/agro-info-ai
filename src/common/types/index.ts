import type { TOUR_TARGETS } from "../constants";

/** Longitude first, as in GeoJSON. */
export type Point = [longitude: number, latitude: number];

export type CoordinatesResult =
  | { status: "area"; hectares: number }
  | { status: "markers" | "outside" | "invalid" };

export type Language = "uk" | "en";

export type TourTarget = keyof typeof TOUR_TARGETS;
