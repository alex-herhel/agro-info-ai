import type { RequestLimit } from "@/common/types";

import type { LockReason } from "../types";

export function getLockReason(requestLimit: RequestLimit | null): LockReason | null {
  if (requestLimit?.left === 0) {
    return "no_requests_left";
  }

  return requestLimit?.is_budget_reached ? "budget_reached" : null;
}
