import { useLanguage } from "@/common/hooks/useLanguage";
import type { CoordinatesResult, Point } from "@/common/types";

import { MIN_AREA_POINTS } from "../constants";
import { isInUkraine } from "../utils/boundaries";
import { getHectares, isValidArea } from "../utils/geometry";
import { getMapSelection } from "../utils/selection";

import { useDrawing } from "./useDrawing";
import { useMap } from "./useMap";
import { useMapLanguage } from "./useMapLanguage";
import { useOblast } from "./useOblast";
import { useSatellite } from "./useSatellite";
import { useShape } from "./useShape";
import { useTerrainCheck } from "./useTerrainCheck";

export type AgroMap = ReturnType<typeof useAgroMap>;

export function useAgroMap() {
  const { language } = useLanguage();
  const { containerRef, map, hasLoadError } = useMap(language);
  const { isSatellite, toggleSatellite } = useSatellite(map);
  const { oblastCode, selectOblast, clearOblast } = useOblast(map);
  const { shape, setShape, showShape } = useShape(map);
  const { isDrawing, drawingError, eraseShape, toggleDrawing } = useDrawing({
    map,
    shape,
    setShape,
    showShape,
  });
  const { terrain, isChecking } = useTerrainCheck(map, shape);

  useMapLanguage(map, language);

  function showCoordinates(points: Point[]): CoordinatesResult {
    const isArea = points.length >= MIN_AREA_POINTS;

    if (!points.every(isInUkraine)) {
      return { status: "outside" };
    }

    if (isArea && !isValidArea(points)) {
      return { status: "invalid" };
    }

    eraseShape();
    clearOblast();
    showShape(isArea ? "area" : "markers", points);

    // The new shape is in the state only after the next render, so the chat gets it from here.
    return isArea
      ? { status: "area", plot: { kind: "area", points }, hectares: getHectares(points) }
      : { status: "markers", plot: { kind: "markers", points } };
  }

  return {
    containerRef,
    isReady: map !== null,
    hasLoadError,
    isSatellite,
    toggleSatellite,
    oblastCode,
    selectOblast,
    shape,
    selection: getMapSelection(shape, oblastCode, language),
    isDrawing,
    drawingError,
    eraseShape,
    toggleDrawing,
    terrain,
    isChecking,
    showCoordinates,
  };
}
