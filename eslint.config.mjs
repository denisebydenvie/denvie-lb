import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Content is read ONLY through lib/data (Stage 5 swaps the source to the CMS).
  {
    files: ["components/**", "app/**"],
    rules: {
      "no-restricted-imports": ["error", { patterns: [{ group: ["@/content/*", "**/content/*"], message: "Read content through @/lib/data instead." }] }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
