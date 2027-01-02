import { HAND_GAP, HAND_SIZE, SPOTLIGHT_PADDING } from "../constants";
import type { Hand, Placement, Rect, Side } from "../types";

type PlacementElements = { layer: HTMLElement; guide: HTMLElement; target: Element | null };

function getOverlap(first: Rect, second: Rect): Rect {
  const left = Math.max(first.left, second.left);
  const top = Math.max(first.top, second.top);
  const right = Math.min(first.left + first.width, second.left + second.width);
  const bottom = Math.min(first.top + first.height, second.top + second.height);

  return { left, top, width: Math.max(0, right - left), height: Math.max(0, bottom - top) };
}

function getOverlapSize(first: Rect, second: Rect) {
  const { width, height } = getOverlap(first, second);

  return width * height;
}

function getPaddedRect(target: Element): Rect {
  const { left, top, width, height } = target.getBoundingClientRect();

  return {
    left: left - SPOTLIGHT_PADDING,
    top: top - SPOTLIGHT_PADDING,
    width: width + SPOTLIGHT_PADDING * 2,
    height: height + SPOTLIGHT_PADDING * 2,
  };
}

/** A target inside a scrolled panel can be partly hidden by the edges of the panel. */
function getSpotlight(target: Element, layer: HTMLElement): Rect {
  const layerRect = layer.getBoundingClientRect();
  let rect = getOverlap(getPaddedRect(target), layerRect);

  // Goes up through the parents and stops at the first one that holds the layer too, or at the top of the page.
  for (let parent = target.parentElement; parent?.contains(layer) === false; parent = parent.parentElement) {
    if (getComputedStyle(parent).overflowY !== "visible") {
      rect = getOverlap(rect, parent.getBoundingClientRect());
    }
  }

  return { ...rect, left: rect.left - layerRect.left, top: rect.top - layerRect.top };
}

function getGuideRect(guide: HTMLElement, side: Side, area: Rect): Rect {
  const { offsetWidth: width, offsetHeight: height } = guide;

  return { left: 0, top: side === "top" ? 0 : area.height - height, width, height };
}

function getGuideSide(guide: HTMLElement, spotlight: Rect, area: Rect): Side {
  const bottomOverlap = getOverlapSize(getGuideRect(guide, "bottom", area), spotlight);
  const topOverlap = getOverlapSize(getGuideRect(guide, "top", area), spotlight);

  return bottomOverlap <= topOverlap ? "bottom" : "top";
}

function getHand(spotlight: Rect, guideRect: Rect, area: Rect): Hand {
  const left = spotlight.left + (spotlight.width - HAND_SIZE) / 2;
  const below = { left, top: spotlight.top + spotlight.height + HAND_GAP, isPointingDown: false };
  const above = { left, top: spotlight.top - HAND_GAP - HAND_SIZE, isPointingDown: true };

  function isFree({ top }: Hand) {
    const rect = { left, top, width: HAND_SIZE, height: HAND_SIZE };

    return top >= 0 && top + HAND_SIZE <= area.height && getOverlapSize(rect, guideRect) === 0;
  }

  return [below, above].find(isFree) ?? { ...below, top: Math.min(below.top, area.height - HAND_SIZE) };
}

export function getPlacement({ layer, guide, target }: PlacementElements): Placement {
  const area = { left: 0, top: 0, width: layer.clientWidth, height: layer.clientHeight };

  if (!target) {
    return { area, spotlight: null, guideSide: "bottom", hand: null };
  }

  const spotlight = getSpotlight(target, layer);
  const guideSide = getGuideSide(guide, spotlight, area);

  return { area, spotlight, guideSide, hand: getHand(spotlight, getGuideRect(guide, guideSide, area), area) };
}

/** Without a spotlight the first panel covers the whole area and the others are empty. */
export function getShades({ area, spotlight }: Placement): Rect[] {
  const { left, top, width, height } = spotlight ?? { left: 0, top: area.height, width: area.width, height: 0 };
  const right = left + width;
  const bottom = top + height;

  return [
    { left: 0, top: 0, width: area.width, height: top },
    { left: 0, top, width: left, height },
    { left: right, top, width: area.width - right, height },
    { left: 0, top: bottom, width: area.width, height: area.height - bottom },
  ];
}
