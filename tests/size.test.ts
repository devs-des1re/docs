import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const MAX_JS = 46_000;
const MAX_TOTAL = 75_000;

type Route = {
  route: string;
  gzipHtml: number;
  gzipJs: number;
  gzipCss: number;
};

const { routes }: { routes: Route[] } = JSON.parse(
  readFileSync("playground/.krate/build-summary.json", "utf8"),
);

describe("page size", () => {
  it.each(routes)("$route stays small", ({ gzipHtml, gzipJs, gzipCss }) => {
    expect(gzipJs).toBeLessThan(MAX_JS);
    expect(gzipHtml + gzipJs + gzipCss).toBeLessThan(MAX_TOTAL);
  });
});
