import type { TourStep } from "./types";

export const TOUR_STEPS: TourStep[] = [
  "welcome",
  "selectPlot",
  "erasePlot",
  "satellite",
  "oblast",
  "demoNotice",
  "messageForm",
  "apiKey",
];

export const TOUR_COOKIE = "tour=seen";
export const TOUR_COOKIE_ATTRIBUTES = "path=/; max-age=31536000; samesite=lax";

export const TOUR_BUTTON_LABEL = "?";
export const MASCOT_PATH = "/mascot/kolos.webp";

export const SPOTLIGHT_PADDING = 4;

/** The size matches the class of the hand in `styles.ts`. */
export const HAND_SIZE = 40;
/** Leaves room for the movement of the hand, so it never covers the element. */
export const HAND_GAP = 10;
