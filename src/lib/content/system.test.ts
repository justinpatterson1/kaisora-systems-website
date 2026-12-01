import { describe, expect, it } from "vitest";

import { SYSTEM_PATH, SYSTEM_SERVICES } from "./system";

/* Node sub-labels don't wrap; past these lengths they clip at 1000px. */
describe("system panel labels", () => {
  it.each([
    ["path", SYSTEM_PATH, 18],
    ["service", SYSTEM_SERVICES, 16],
  ] as const)("keeps %s sub-labels short enough to fit", (_row, nodes, max) => {
    for (const node of nodes) expect(node.sub.length, node.sub).toBeLessThanOrEqual(max);
  });
});
