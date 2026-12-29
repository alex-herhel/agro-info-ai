export const REQUEST_LIMIT = 2;

export const CHAT_API_PATH = "/api/chat";
export const CHAT_API_TIMEOUT = 10_000;
/** The server refuses longer messages. */
export const MAX_MESSAGE_LENGTH = 4000;
export const COORDINATE_DIGITS = 4;
export const CLIMATE_DIGITS = 1;

export const COORDINATE_PAIR = /(?<![\d.])(-?\d{1,3}(?:\.\d+)?)\s*[,\s]\s*(-?\d{1,3}(?:\.\d+)?)(?![\d.])/g;

export const MONTHS_IN_YEAR = 12;
export const MONTH_LABEL_LENGTH = 3;
/** One label is skipped after each shown month: all twelve do not fit. */
export const SKIPPED_MONTH_LABELS = 1;
export const CHART_TICK_SIZE = 10;
export const CHART_AXIS_WIDTH = 28;
export const CHART_MARGIN = { top: 4, right: 0, bottom: 0, left: 0 };

export const API_KEY_PREFIX = "sk-ant-";
export const LOGIN_TOKEN_PREFIX = "sk-ant-oat";
export const API_KEY_FORMAT = /^sk-ant-[\w-]{20,}$/;
export const API_KEY_PLACEHOLDER = "sk-ant-…";

export const BYTES_IN_KILOBYTE = 1024;
export const BYTES_IN_MEGABYTE = BYTES_IN_KILOBYTE ** 2;
export const MAX_FILE_BYTES = 10 * BYTES_IN_MEGABYTE;
export const FILE_EXTENSIONS = [
  ".pdf",
  ".doc",
  ".docx",
  ".txt",
  ".csv",
  ".geojson",
  ".kml",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
];
