import { NextResponse, type NextRequest } from "next/server";

import { CSP_DIRECTIVES, CSP_HEADER } from "./constants";

function getContentSecurityPolicy(nonce: string) {
  const isDevelopment = process.env.NODE_ENV === "development";
  const scripts = `script-src 'self' 'nonce-${nonce}'`;
  const styles = "style-src 'self'";

  return [
    ...CSP_DIRECTIVES,
    isDevelopment ? `${scripts} 'unsafe-eval'` : scripts,
    isDevelopment ? `${styles} 'unsafe-inline'` : styles,
  ].join("; ");
}

export function proxy(request: NextRequest) {
  const nonce = btoa(crypto.randomUUID());
  const policy = getContentSecurityPolicy(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(CSP_HEADER, policy);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set(CSP_HEADER, policy);

  return response;
}
