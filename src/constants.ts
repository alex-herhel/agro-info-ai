import { BASEMAP_HOST, SATELLITE_HOST } from "@/common/constants";

export const CSP_HEADER = "Content-Security-Policy";

export const CSP_DIRECTIVES = [
  "default-src 'none'",
  `connect-src 'self' ${BASEMAP_HOST} ${SATELLITE_HOST}`,
  `img-src 'self' data: blob: ${BASEMAP_HOST} ${SATELLITE_HOST}`,
  "worker-src 'self'",
  "font-src 'self'",
  "manifest-src 'self'",
  "form-action 'self'",
  "base-uri 'none'",
  "frame-ancestors 'none'",
];
