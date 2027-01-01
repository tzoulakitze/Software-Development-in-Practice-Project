import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["coverage/", "docs/"] },
  js.configs.recommended,
  { languageOptions: { globals: globals.node } },
];