import { LngLat, MercatorCoordinate, type Map as MapLibreMap } from "maplibre-gl";

import { MAX_ZOOM, TILE_SIZE, UKRAINE_BOUNDS, UKRAINE_PADDING } from "../constants";

type View = { center: LngLat; zoom: number };

function getLimitedValue(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/** The view of the whole of Ukraine in the current window. */
function getHomeView(map: MapLibreMap): View | null {
  const camera = map.cameraForBounds(UKRAINE_BOUNDS, { padding: UKRAINE_PADDING });

  return camera?.center && camera.zoom !== undefined
    ? { center: LngLat.convert(camera.center), zoom: camera.zoom }
    : null;
}

/** Keeps the camera inside the home view. At the home zoom there is no room to move at all. */
function getViewLimiter(map: MapLibreMap, home: View) {
  const { clientWidth, clientHeight } = map.getContainer();
  const homeWorldSize = TILE_SIZE * 2 ** home.zoom;
  const homeCenter = MercatorCoordinate.fromLngLat(home.center);

  return (center: LngLat, zoom: number): View => {
    const limitedZoom = getLimitedValue(zoom, home.zoom, MAX_ZOOM);

    if (limitedZoom === home.zoom) {
      return home;
    }

    const freeShare = 1 - 2 ** (home.zoom - limitedZoom);
    const maxShiftX = (clientWidth / homeWorldSize / 2) * freeShare;
    const maxShiftY = (clientHeight / homeWorldSize / 2) * freeShare;
    const { x, y } = MercatorCoordinate.fromLngLat(center);

    const limitedCenter = new MercatorCoordinate(
      getLimitedValue(x, homeCenter.x - maxShiftX, homeCenter.x + maxShiftX),
      getLimitedValue(y, homeCenter.y - maxShiftY, homeCenter.y + maxShiftY),
    );

    return { center: limitedCenter.toLngLat(), zoom: limitedZoom };
  };
}

/** The furthest view is the whole of Ukraine, whatever the window size is. */
export function updateViewLimits(map: MapLibreMap) {
  const wasHome = map.getZoom() <= map.getMinZoom();

  map.setTransformConstrain(null);
  map.setMinZoom(0);

  const home = getHomeView(map);

  if (!home) {
    return;
  }

  map.setTransformConstrain(getViewLimiter(map, home));
  map.setMinZoom(home.zoom);

  if (wasHome) {
    map.jumpTo(home);
  }
}
