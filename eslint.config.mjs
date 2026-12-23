import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["**/dist", "**/.krate", ".fixtures", "**/krate-*.d.ts"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  prettier,
  {
    files: ["src/lib/logger.ts"],
    rules: {
      "@typescript-eslint/no-unused-expressions": [
        "error",
        { allowTernary: true },
      ],
    },
  },
);
