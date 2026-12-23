import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Dependencies point one way: app → features → shared (components, lib, config).
const restrict = (files, ...patterns) => ({
  files,
  rules: { "no-restricted-imports": ["error", { patterns }] },
});

const publicApiOnly = {
  group: ["@/features/*/*"],
  message: "Import from the feature's public API: @/features/<name>.",
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  restrict(["src/app/**"], publicApiOnly, {
    group: ["@/lib/microcms/*"],
    message: "Routes don't call microCMS. Use a feature's API.",
  }),
  restrict(
    ["src/features/**"],
    publicApiOnly,
    { group: ["@/app/*"], message: "Features can't depend on routes." },
    {
      regex: "^(\\.\\./)+(author|blog|category)(/|$)",
      message: "Don't reach into another feature. Use @/features/<name>.",
    },
  ),
  restrict(["src/components/**", "src/lib/**", "src/config/**"], {
    group: ["@/app/*", "@/features/*"],
    message: "Shared code can't depend on features or routes.",
  }),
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
