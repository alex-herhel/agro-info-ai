import type { RequestLimit } from "@/common/types";

import { REQUEST_LIMIT_API_PATH } from "../constants";

/** Throws when the server does not answer. */
export async function getRequestLimit(): Promise<RequestLimit> {
  const response = await fetch(REQUEST_LIMIT_API_PATH, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(response.statusText);
  }

  return response.json();
}
