import { NextResponse, type NextRequest } from "next/server";

import {
  CSP_DEVELOPMENT_SCRIPTS,
  CSP_DEVELOPMENT_STYLES,
  CSP_DIRECTIVES,
  CSP_HEADER,
  CSP_SCRIPTS,
  CSP_STYLES,
} from "./constants";

function getContentSecurityPolicy(nonce: string) {
  const isDevelopment = process.env.NODE_ENV === "development";
  const scripts = `${CSP_SCRIPTS} 'nonce-${nonce}'`;

  return [
    ...CSP_DIRECTIVES,
    isDevelopment ? `${scripts} ${CSP_DEVELOPMENT_SCRIPTS}` : scripts,
    isDevelopment ? `${CSP_STYLES} ${CSP_DEVELOPMENT_STYLES}` : CSP_STYLES,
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
