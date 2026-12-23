import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { docsTheme } from "../src/index";

describe("docsTheme", () => {
  it("points Krate at a layout that exists", () => {
    const { module } = docsTheme();

    expect(module).toBeDefined();
    expect(existsSync(fileURLToPath(module!))).toBe(true);
  });

  it("forwards its options", () => {
    const nav = [{ text: "Guide", link: "/docs" }];

    expect(docsTheme({ nav }).options).toMatchObject({ nav });
  });

  it("uses a replacement layout when given one", () => {
    const theme = docsTheme({}, { layout: "./src/theme/layout.tsx" });

    expect(theme.layout).toBe("./src/theme/layout.tsx");
    expect(theme.module).toBeUndefined();
  });
});
