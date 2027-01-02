import type { CrossingKind, Shape } from "../types";

export const POINT_HIT_RADIUS = 12;
export const MIN_AREA_POINTS = 3;
export const MAX_AREA_POINTS = 1000;
export const MIN_AREA_HECTARES = 0.01;
export const EARTH_RADIUS_METERS = 6371008.8;
export const SQUARE_METERS_IN_HECTARE = 10_000;

export const EMPTY_SHAPE: Shape = { kind: "empty", points: [] };

export const FULL_DETAIL_ZOOM = 14;
export const PARTIAL_DETAIL_ZOOM = 12;
export const MAX_RIVER_NAMES = 3;

export const ROAD_KINDS: Record<string, CrossingKind> = {
  motorway: "mainRoad",
  trunk: "mainRoad",
  primary: "mainRoad",
  secondary: "mainRoad",
  tertiary: "mainRoad",
  minor: "localRoad",
  service: "serviceRoad",
  track: "serviceRoad",
};
