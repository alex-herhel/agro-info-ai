import type { Feature, FeatureCollection, MultiPolygon } from "geojson";

import { WORLD_RING } from "../constants";

import { getOtherOblasts, UKRAINE } from "./boundaries";

/** Covers the world except Ukraine. */
export function getCountryMask(): Feature<MultiPolygon> {
  const polygons = UKRAINE.coordinates;
  const outerRings = polygons.map(([outerRing]) => outerRing);
  const innerRings = polygons.flatMap(([, ...holes]) => holes);

  return {
    type: "Feature",
    properties: {},
    geometry: {
      type: "MultiPolygon",
      coordinates: [[WORLD_RING, ...outerRings], ...innerRings.map((ring) => [ring])],
    },
  };
}

/** Made of the other oblasts: MapLibre draws a mask with a hole for one oblast inaccurately. */
export function getOblastMask(code: string): FeatureCollection {
  return { type: "FeatureCollection", features: [getCountryMask(), ...getOtherOblasts(code)] };
}
