export const SECURITY_HEADERS = [
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(), payment=()" },
];

export const API_URL_VARIABLE = "AGRO_INFO_API_URL";
export const DEFAULT_API_URL = "http://127.0.0.1:8001";
export const API_PATHS = "/api/:path*";
