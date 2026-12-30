import { useLanguage } from "@/common/hooks/useLanguage";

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
  const { oblastCode, selectOblast } = useOblast(map);
  const { shape, setShape, showArea } = useShape(map);
  const { isDrawing, drawingError, eraseShape, toggleDrawing } = useDrawing({
    map,
    shape,
    setShape,
    showArea,
  });
  const { terrain, isChecking } = useTerrainCheck(map, shape);

  useMapLanguage(map, language);

  return {
    containerRef,
    isReady: map !== null,
    hasLoadError,
    isSatellite,
    toggleSatellite,
    oblastCode,
    selectOblast,
    shape,
    /** An unfinished drawing is not a plot. */
    plot: shape.kind === "area" ? shape.points : null,
    isDrawing,
    drawingError,
    eraseShape,
    toggleDrawing,
    terrain,
    isChecking,
  };
}
