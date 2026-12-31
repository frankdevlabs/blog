import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import { importX } from "eslint-plugin-import-x";
import prettier from "eslint-plugin-prettier/recommended";
import astro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";
import { createRequire } from "node:module";

// eslint-plugin-react cannot detect the React version under ESLint 10 (its "detect" setting calls an
// API that ESLint 10 removed), so read the version that the website has installed.
function getReactVersion() {
  try {
    return createRequire(import.meta.url)("./web/node_modules/react/package.json").version;
  } catch {
    return "19.0";
  }
}

const REACT_FILES = ["**/*.js", "**/*.jsx", "**/*.mjs", "**/*.tsx"];

export default [
  {
    ignores: [
      "**/node_modules/**",
      "web/public/**",
      "web/.astro/**",
      "studio/build/**",
      "studio/dist/**",
      "studio/.sanity/**",
    ],
  },
  js.configs.recommended,
  importX.flatConfigs.errors,
  // Not for .astro files: their HTML looks like JSX but is not React.
  ...[react.configs.flat.recommended, react.configs.flat["jsx-runtime"]].map((config) => ({
    ...config,
    files: REACT_FILES,
  })),
  {
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        ...globals.node,
        ...globals.browser,
      },
    },
    linterOptions: {
      reportUnusedDisableDirectives: "error",
    },
    settings: {
      react: {
        pragma: "React",
        version: getReactVersion(),
      },
    },
  },
  {
    files: REACT_FILES,
    rules: {
      "react/prop-types": "off",
    },
  },
  // The website is written in TypeScript and Astro. `astro check` (npm run check in web) checks the
  // types; here only the rules that need no type information.
  ...tseslint.configs.recommended.map((config) => ({
    ...config,
    files: ["web/**/*.ts", "web/**/*.tsx", "web/**/*.astro"],
  })),
  ...astro.configs.recommended,
  {
    // TypeScript and Astro find their own imports (`astro check`), also those without an extension
    // and those that only Astro knows, such as astro:assets.
    files: ["web/**/*.ts", "web/**/*.tsx", "web/**/*.astro"],
    rules: {
      "import-x/no-unresolved": "off",
    },
  },
  {
    files: ["web/**/*.astro"],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
      },
    },
  },
  {
    // What Astro writes itself: the types of the project
    files: ["web/src/env.d.ts"],
    rules: {
      "@typescript-eslint/triple-slash-reference": "off",
    },
  },
  // Keep last: turns off the rules that conflict with Prettier and reports formatting as lint errors.
  prettier,
];
