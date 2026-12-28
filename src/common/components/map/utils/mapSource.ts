import type { GeoJSON } from "geojson";
import type { GeoJSONSource, Map as MapLibreMap } from "maplibre-gl";

export function updateSource(map: MapLibreMap, sourceId: string, data: GeoJSON) {
  map.getSource<GeoJSONSource>(sourceId)?.setData(data);
}

export function updateLayerVisibility(map: MapLibreMap, layerId: string, isVisible: boolean) {
  map.setLayoutProperty(layerId, "visibility", isVisible ? "visible" : "none");
}
