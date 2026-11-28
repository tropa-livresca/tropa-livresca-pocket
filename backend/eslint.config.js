import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";
import { globalIgnores } from "eslint/config";

export default [
  globalIgnores(["node_modules/**", "build/**", "dist/**", "coverage/**"]),

  js.configs.recommended,

  {
    files: ["**/*.js"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node,
      },
    },

    rules: {
      "no-undef": "error",

      "no-unused-vars": [
        "error",
        {
          vars: "all",
          args: "all",
          ignoreRestSiblings: false,
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
      "no-warning-comments": [
        "error",
        {
          terms: ["todo", "fixme", "xxx", "all"],
          location: "start",
        },
      ],

      "no-unused-expressions": [
        "error",
        {
          allowShortCircuit: false,
          allowTernary: false,
          allowTaggedTemplates: false,
        },
      ],

      "no-useless-assignment": "error",
      "no-useless-return": "error",
      "no-useless-concat": "error",
      "no-useless-computed-key": "error",
      "no-useless-constructor": "error",
      "no-useless-rename": "error",
      "no-useless-escape": "error",
      "no-useless-catch": "error",
      "no-useless-call": "error",
    },
  },

  prettier,
];
