import type { Map as MapLibreMap, MapMouseEvent } from "maplibre-gl";
import { useEffect, useState } from "react";

import type { Point } from "@/common/types";

import {
  EMPTY_SHAPE,
  MAX_AREA_POINTS,
  MIN_AREA_POINTS,
  POINT_HIT_RADIUS,
  SOURCE_IDS,
} from "../constants";
import type { DrawingError, Shape } from "../types";
import { isInUkraine } from "../utils/boundaries";
import { isSelfCrossing, isValidArea } from "../utils/geometry";
import { updateSource } from "../utils/mapSource";

type DrawingOptions = {
  map: MapLibreMap | null;
  shape: Shape;
  setShape: (shape: Shape) => void;
  showArea: (points: Point[]) => void;
};

function isNearPoint(event: MapMouseEvent, point: Point | undefined) {
  return Boolean(point) && event.target.project(point as Point).dist(event.point) <= POINT_HIT_RADIUS;
}

function getPointError(points: Point[], newPoint: Point): DrawingError | null {
  if (points.length >= MAX_AREA_POINTS) {
    return "tooManyPoints";
  }

  if (!isInUkraine(newPoint)) {
    return "outside";
  }

  return isSelfCrossing([...points, newPoint], false) ? "crossing" : null;
}

function getClosingError(points: Point[]): DrawingError | null {
  if (points.length < MIN_AREA_POINTS) {
    return "tooFewPoints";
  }

  return isValidArea(points) ? null : "closing";
}

export function useDrawing({ map, shape, setShape, showArea }: DrawingOptions) {
  const [drawingError, setDrawingError] = useState<DrawingError | null>(null);
  const { points } = shape;
  const isDrawing = shape.kind === "drawing";

  // No dependency list: the handlers use the latest points, so they are replaced after every render.
  useEffect(() => {
    if (!map || !isDrawing) {
      return;
    }

    function closeArea() {
      const error = getClosingError(points);

      setDrawingError(error);

      if (!error) {
        showArea(points);
      }
    }

    function addPoint(newPoint: Point) {
      const error = getPointError(points, newPoint);

      setDrawingError(error);

      if (!error) {
        setShape({ kind: "drawing", points: [...points, newPoint] });
      }
    }

    function handleClick(event: MapMouseEvent) {
      if (isNearPoint(event, points.at(-1))) {
        return;
      }

      if (points.length >= MIN_AREA_POINTS && isNearPoint(event, points[0])) {
        closeArea();
      } else {
        addPoint(event.lngLat.toArray());
      }
    }

    function handleDoubleClick(event: MapMouseEvent) {
      if (isNearPoint(event, points.at(-1))) {
        closeArea();
      }
    }

    map.on("click", handleClick);
    map.on("dblclick", handleDoubleClick);

    return () => {
      map.off("click", handleClick);
      map.off("dblclick", handleDoubleClick);
    };
  });

  useEffect(() => {
    const lastPoint = points.at(-1);

    if (!map || !isDrawing || !lastPoint) {
      return;
    }

    const currentMap = map;
    const startPoint = lastPoint;

    function updatePreview(event: MapMouseEvent) {
      const coordinates = [startPoint, event.lngLat.toArray()];

      updateSource(currentMap, SOURCE_IDS.preview, { type: "LineString", coordinates });
    }

    map.on("mousemove", updatePreview);

    return () => {
      map.off("mousemove", updatePreview);
      updateSource(map, SOURCE_IDS.preview, { type: "FeatureCollection", features: [] });
    };
  }, [map, isDrawing, points]);

  useEffect(() => {
    if (map) {
      map.getCanvas().style.cursor = isDrawing ? "crosshair" : "";
    }
  }, [map, isDrawing]);

  function eraseShape() {
    setDrawingError(null);
    setShape(EMPTY_SHAPE);
  }

  function toggleDrawing() {
    setDrawingError(null);
    setShape(isDrawing ? EMPTY_SHAPE : { kind: "drawing", points: [] });
  }

  return { isDrawing, drawingError, eraseShape, toggleDrawing };
}
