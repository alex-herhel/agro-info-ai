import type { Map as MapLibreMap } from "maplibre-gl";
import { useEffect, useState } from "react";

import type { Shape, TerrainCheck } from "../types";
import { getTerrainCheck } from "../utils/terrain";

type ShapeCheck = { shape: Shape; result: TerrainCheck };

export function useTerrainCheck(map: MapLibreMap | null, shape: Shape) {
  const [check, setCheck] = useState<ShapeCheck | null>(null);

  const canCheck = shape.points.length > 0 && (shape.kind === "drawing" || shape.kind === "area");
  const terrain = canCheck && check?.shape === shape ? check.result : null;

  useEffect(() => {
    if (!map || !canCheck) {
      return;
    }

    const currentMap = map;

    function updateCheck() {
      setCheck({ shape, result: getTerrainCheck(currentMap, shape) });
    }

    // "idle" fires when the camera has stopped and all visible tiles are loaded.
    map.once("idle", updateCheck);

    return () => {
      map.off("idle", updateCheck);
    };
  }, [map, shape, canCheck]);

  return { terrain, isChecking: canCheck && !terrain };
}
