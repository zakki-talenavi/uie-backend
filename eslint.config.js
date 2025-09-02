import js from "@eslint/js";
import { default as eslintPluginImport, default as importPlugin } from "eslint-plugin-import";
import prettierPlugin from "eslint-plugin-prettier";
import promisePlugin from "eslint-plugin-promise";
import securityPlugin from "eslint-plugin-security";
import unusedImports from "eslint-plugin-unused-imports";
import tseslint from "typescript-eslint";

export default [
  {
    ignores: ["node_modules", "dist", "build", "coverage", ".turbo", "supabase/.temp"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  importPlugin.configs.recommended,
  importPlugin.configs.typescript,
  promisePlugin.configs["flat/recommended"],
  securityPlugin.configs.recommended,
  {
    plugins: {
      prettier: prettierPlugin,
      "unused-imports": unusedImports,
      import: eslintPluginImport,
    },
    rules: {
      "prettier/prettier": "error",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
      "@typescript-eslint/no-unused-vars": "off",
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "warn",
        { args: "after-used", argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "import/no-unresolved": "error",
      "import/order": [
        "warn",
        {
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
          groups: [
            "builtin",
            "external",
            "internal",
            ["parent", "sibling", "index"],
            "object",
            "type",
          ],
          pathGroups: [{ pattern: "@/**", group: "internal", position: "before" }],
          pathGroupsExcludedImportTypes: ["builtin"],
        },
      ],
      "promise/always-return": "off",
      "promise/catch-or-return": ["warn", { allowFinally: true }],
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "no-undef": "off",
      "security/detect-object-injection": "off",
      "no-trailing-spaces": "error",
      "eol-last": ["error", "always"],
    },
  },
];
