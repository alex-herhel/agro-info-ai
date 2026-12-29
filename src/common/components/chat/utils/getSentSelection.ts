import type { CoordinatesResult, MapSelection } from "@/common/types";

/**
 * Coordinates in a message replace the plot and clear the oblast, but the selection from the props is
 * still the old one at that moment. Refused coordinates change nothing on the map: the older plot stays
 * there, but the message is not about it.
 */
export function getSentSelection(selection: MapSelection, result: CoordinatesResult | null): MapSelection {
  switch (result?.status) {
    case undefined:
      return selection;
    case "area":
      return { plot: result.plot, hectares: result.hectares, oblast: null };
    case "markers":
      return { plot: result.plot, hectares: null, oblast: null };
    default:
      return { ...selection, plot: null, hectares: null };
  }
}
