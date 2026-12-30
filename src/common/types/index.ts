import type { TOUR_TARGETS } from "../constants";

import type { components } from "./api";

/** Longitude first, as in GeoJSON. */
export type Point = [longitude: number, latitude: number];

export type CoordinatesResult =
  | { status: "area"; hectares: number }
  | { status: "markers" | "outside" | "invalid" };

type ApiSchemas = components["schemas"];

export type ChatEvent =
  | ApiSchemas["StageEvent"]
  | ApiSchemas["DeltaEvent"]
  | ApiSchemas["ResultEvent"];
export type ChatRequest = ApiSchemas["ChatRequest"];
export type RequestLimit = ApiSchemas["RequestLimit"];

/** The plot a chat message is about. */
export type Plot = ChatRequest["plot"];

export type Language = "uk" | "en";

export type TourTarget = keyof typeof TOUR_TARGETS;
