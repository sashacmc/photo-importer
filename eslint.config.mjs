import html from "eslint-plugin-html";
import globals from "globals";

export default [{
  files: ["web/**/*.html"],
  plugins: { html },
  languageOptions: {
    ecmaVersion: 2020,
    sourceType: "script",
    globals: { ...globals.browser, ...globals.jquery },
  },
  rules: {
  "no-eval": "error",
  "no-undef": "error",
  "no-unused-vars": [
    "warn",
    {
      "varsIgnorePattern": "^(g_|sendCommand|reload|init)",
      "argsIgnorePattern": ".*"
    }
  ],
  "eqeqeq": [
    "warn",
    "smart"
  ],
  "no-var": "warn"
}
}];
