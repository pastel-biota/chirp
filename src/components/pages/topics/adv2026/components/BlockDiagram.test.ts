import { describe, expect, it } from "vitest";
import { lerpNicely } from "./BlockDiagram";

describe("BlockDiagram / lerpNicely", () => {
  it("returns the thing the value within the expected range", () => {
    for(let t = 0; t <= 10; t++) {
      const y = lerpNicely(t / 10);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThanOrEqual(1);
      console.log(`${t},${y}`)
    }
  });
})
