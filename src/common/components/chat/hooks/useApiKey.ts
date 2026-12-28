import { useState } from "react";

import { API_KEY_FORMAT, LOGIN_TOKEN_PREFIX } from "../constants";
import type { KeyError } from "../types";

function getKeyError(key: string): KeyError | null {
  if (key.startsWith(LOGIN_TOKEN_PREFIX)) {
    return "loginToken";
  }

  return API_KEY_FORMAT.test(key) ? null : "format";
}

/** The key must stay in memory: never store it, log it, render it or return it from this hook. */
export function useApiKey() {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [keyError, setKeyError] = useState<KeyError | null>(null);

  function saveKey(value: string) {
    const key = value.trim();
    const error = getKeyError(key);

    setKeyError(error);
    setApiKey(error ? null : key);
  }

  function forgetKey() {
    setApiKey(null);
  }

  return { isKeySet: apiKey !== null, keyError, saveKey, forgetKey };
}
