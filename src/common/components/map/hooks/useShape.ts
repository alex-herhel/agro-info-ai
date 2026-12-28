import type { Map as MapLibreMap } from "maplibre-gl";
import { useEffect, useState } from "react";

import type { Point } from "@/common/types";

import { AREA_FIT_OPTIONS, EMPTY_SHAPE, SOURCE_IDS } from "../constants";
import type { Shape } from "../types";
import { getBounds } from "../utils/geometry";
import { updateSource } from "../utils/mapSource";
import { getShapeFeatures } from "../utils/shape";

export function useShape(map: MapLibreMap | null) {
  const [shape, setShape] = useState<Shape>(EMPTY_SHAPE);

  useEffect(() => {
    if (map) {
      updateSource(map, SOURCE_IDS.shape, getShapeFeatures(shape));
    }
  }, [map, shape]);

  function showShape(kind: "area" | "markers", points: Point[]) {
    setShape({ kind, points });
    map?.fitBounds(getBounds({ type: "MultiPoint", coordinates: points }), AREA_FIT_OPTIONS);
  }

  return { shape, setShape, showShape };
}
