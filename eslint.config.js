import globals from "globals";
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import pluginReactHooks from "eslint-plugin-react-hooks";
import pluginJsxA11y from "eslint-plugin-jsx-a11y";
// import { FlatCompat } from "@eslint/eslintrc"; // Removed FlatCompat
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// const compat = new FlatCompat({ // Removed FlatCompat
//   baseDirectory: __dirname,
//   recommendedConfig: js.configs.recommended,
// });

export default tseslint.config(
  {
    ignores: [
      ".next/**",
      "out/**",
      "build/**",
      "node_modules/",
      "dist/",
      "next-env.d.ts",
      "public/",
      "*.config.js",
      "*.config.mjs",
      "*.config.cjs",
    ],
  },
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        ecmaVersion: "latest",
        sourceType: "module",
        project: ["./tsconfig.json"],
        tsconfigRootDir: __dirname,
      },
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      "@typescript-eslint": tseslint.plugin,
      react: pluginReact, // Manually added
      "react-hooks": pluginReactHooks, // Manually added
      "jsx-a11y": pluginJsxA11y, // Manually added
    },
    rules: {
      // ESLint Recommended
      ...js.configs.recommended.rules,
      // TypeScript ESLint Recommended
      ...tseslint.configs.recommended.rules,
      // React Recommended
      ...pluginReact.configs.recommended.rules, // Manually added
      // React Hooks Recommended
      ...pluginReactHooks.configs.recommended.rules, // Manually added
      // JSX-A11y Recommended
      ...pluginJsxA11y.configs.recommended.rules, // Manually added

      // Custom rules or overrides
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  // Removed compat.extends for next/core-web-vitals for now
);
