import { useEffect, useState } from "react";

import type { RequestLimit } from "@/common/types";

import { getRequestLimit } from "../utils/getRequestLimit";

/** How many requests the visitor has left. The server counts them, the chat only shows the number. */
export function useRequestLimit() {
  const [requestLimit, setRequestLimit] = useState<RequestLimit | null>(null);

  async function updateRequestLimit() {
    try {
      setRequestLimit(await getRequestLimit());
    } catch {
      // The last known number stays: the server checks the limit anyway.
    }
  }

  useEffect(() => {
    updateRequestLimit();
  }, []);

  return { requestLimit, updateRequestLimit };
}
