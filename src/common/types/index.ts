import type { TOUR_TARGETS } from "../constants";

import type { components } from "./api";

/** Longitude first, as in GeoJSON. */
export type Point = [longitude: number, latitude: number];

export type CoordinatesResult =
  | { status: "area"; hectares: number }
  | { status: "markers" | "outside" | "invalid" };

type ApiSchemas = components["schemas"];

export type ChatRequest = ApiSchemas["ChatRequest"];
export type ChatResponse = ApiSchemas["ChatResponse"];
export type OblastCode = ApiSchemas["OblastCode"];

/** The plot or the oblast a chat message is about. */
export type Selection = ChatRequest["selection"];

export type Language = "uk" | "en";

export type TourTarget = keyof typeof TOUR_TARGETS;
