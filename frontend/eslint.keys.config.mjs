import vue from "eslint-plugin-vue";
import tsParser from "@typescript-eslint/parser";

export default [
    ...vue.configs["flat/base"],
    {
        files: ["**/*.vue"],
        languageOptions: {
            parserOptions: { parser: tsParser, sourceType: "module" },
        },
        rules: {
            "vue/require-v-for-key": "error",
            "vue/valid-v-for": "error",
        },
    },
];