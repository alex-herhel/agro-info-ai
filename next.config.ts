import type { NextConfig } from "next";

import { API_PATHS, API_URL_VARIABLE, DEFAULT_API_URL, SECURITY_HEADERS } from "./constants";

function getRewrites() {
  const apiUrl = process.env[API_URL_VARIABLE] || DEFAULT_API_URL;

  return [{ source: API_PATHS, destination: `${apiUrl}${API_PATHS}` }];
}

const nextConfig: NextConfig = {
  agentRules: false,
  devIndicators: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: SECURITY_HEADERS }],
  rewrites: async () => getRewrites(),
};

export default nextConfig;
