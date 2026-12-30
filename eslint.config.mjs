import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import { importX } from "eslint-plugin-import-x";
import prettier from "eslint-plugin-prettier/recommended";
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

export default [
  {
    ignores: [
      "**/node_modules/**",
      "web/public/**",
      "web/.cache/**",
      "studio/build/**",
      "studio/dist/**",
      "studio/.sanity/**",
    ],
  },
  js.configs.recommended,
  importX.flatConfigs.errors,
  react.configs.flat.recommended,
  react.configs.flat["jsx-runtime"],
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
    rules: {
      "react/prop-types": "off",
      "react/no-unknown-property": ["error", { ignore: ["css"] }],
    },
  },
  // Keep last: turns off the rules that conflict with Prettier and reports formatting as lint errors.
  prettier,
];
