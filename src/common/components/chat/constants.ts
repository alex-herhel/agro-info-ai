export const CHAT_API_PATH = "/api/chat";
export const REQUEST_LIMIT_API_PATH = "/api/chat/limit";
/** For the whole reply. The time limits of the server add up to 51.5 seconds. */
export const CHAT_API_TIMEOUT = 55_000;
/** The server refuses longer messages. */
export const MAX_MESSAGE_LENGTH = 4000;
/** Browsers round the scroll position. A larger difference means that the visitor scrolled. */
export const SCROLL_TOLERANCE = 2;
/** After this time in the weather step the chat says that it can take longer. */
export const SLOW_WEATHER_DELAY = 4_000;
export const CLIMATE_DIGITS = 1;
export const COST_DIGITS = 5;

export const MONTHS_IN_YEAR = 12;
export const MONTH_LABEL_LENGTH = 3;
/** No label is skipped: all twelve months are named. */
export const MONTH_LABEL_INTERVAL = 0;
export const CHART_TICK_SIZE = 10;
export const CHART_AXIS_WIDTH = 28;
export const CHART_MONTH_GAP = "15%";
export const CHART_MARGIN = { top: 4, right: 0, bottom: 0, left: 0 };
