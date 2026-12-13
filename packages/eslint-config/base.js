import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";
import globals from "globals";

export const base_config = tseslint.config(
    { ignores: ["**/node_modules", "**/dist", "**/.turbo"] },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    {
        files: ["**/*.{js,ts,tsx}"],
        languageOptions: { globals: { ...globals.node } },
    },
    prettier,
);

export default base_config;
