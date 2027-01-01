import js from "@eslint/js";
import comments from "@eslint-community/eslint-plugin-eslint-comments/configs";
import prettier from "eslint-config-prettier";
import sonarjs from "eslint-plugin-sonarjs";
import unicorn from "eslint-plugin-unicorn";
import globals from "globals";

export default [
  { ignores: ["coverage/", "docs/"] },
  js.configs.recommended,
  sonarjs.configs.recommended,
  unicorn.configs.recommended,
  comments.recommended,
  { languageOptions: { globals: globals.node },
  rules: {
   "unicorn/name-replacements": "off",
    "sonarjs/todo-tag": "off",
  }, },
 
  prettier, // keep last: turns off rules that clash with Prettier
];