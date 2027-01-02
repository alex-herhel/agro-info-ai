import { expect, test } from "vitest";

import { getLockReason } from "./getLockReason";

test.each([
  { name: "no requests left", left: 0, isBudgetReached: false, reason: "no_requests_left" },
  { name: "the spending limit is reached", left: 2, isBudgetReached: true, reason: "budget_reached" },
  { name: "neither", left: 2, isBudgetReached: false, reason: null },
])("the chat knows why it is locked: $name", ({ left, isBudgetReached, reason }) => {
  const requestLimit = { total: 3, left, is_budget_reached: isBudgetReached };

  expect(getLockReason(requestLimit)).toBe(reason);
});
