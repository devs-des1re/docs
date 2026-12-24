import { describe, expect, it } from "vitest";
import { tocLine } from "../src/lib/toc-line";

describe("tocLine", () => {
  it("runs straight between entries at the same depth", () => {
    const rows = [
      { x: 4, top: 0, bottom: 20 },
      { x: 4, top: 30, bottom: 50 },
    ];

    expect(tocLine(rows)).toEqual([
      { start: "M4 0", end: "M4 0L4 20" },
      { start: "M4 0L4 20L4 30", end: "M4 0L4 20L4 30L4 50" },
    ]);
  });

  it("curves across to a deeper entry", () => {
    const rows = [
      { x: 4, top: 0, bottom: 20 },
      { x: 16, top: 30, bottom: 50 },
    ];

    expect(tocLine(rows)[1].start).toBe("M4 0L4 20C4 25 16 25 16 30");
  });

  it("has nothing to draw without entries", () => {
    expect(tocLine([])).toEqual([]);
  });
});
