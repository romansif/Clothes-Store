import vue from "eslint-plugin-vue";
import tsParser from "@typescript-eslint/parser";

// ── помощники для селекторов по дереву шаблона ─────────────────────────────
const noAttr = (name) =>
    `:not(:has(VAttribute[directive=false][key.name='${name}'])):not(:has(VAttribute[directive=true][key.argument.name='${name}']))`;

const hasClick = `:has(VAttribute[directive=true][key.name.name='on'][key.argument.name='click'])`;

// есть ли у кнопки/ссылки название: aria-label, title, текст, {{ }}, <slot> или img с непустым alt
const named = [
    "VText[value=/\\S/]",
    "VElement > VExpressionContainer",
    "VElement[name='slot']",
    "VAttribute[directive=true][key.name.name=/^(text|html)$/]",
    "VElement[name='img'] VAttribute[directive=false][key.name='alt'] > VLiteral[value=/\\S/]",
    "VElement[name='img'] VAttribute[directive=true][key.argument.name='alt']",
]
    .map((s) => `:not(:has(${s}))`)
    .join("");
const noLabel = ["aria-label", "aria-labelledby", "title"].map(noAttr).join("");

const BAD_CLASSES = "text-md|break-word"; // дописывай свои «выдуманные» классы
const badClass = new RegExp(`(^|[\\s:])(${BAD_CLASSES})(\\s|$)`).source;

// ── группы проверок ────────────────────────────────────────────────────────
// rules: обычные правила | selectors: для .vue (шаблон) | tsSelectors: для .ts (скрипты)
const groups = {
    keys: {
        rules: { "vue/require-v-for-key": "error", "vue/valid-v-for": "error" },
    },

    vue: {
        rules: { "vue/no-use-v-if-with-v-for": "error" },
        selectors: [
            {
                selector: `VAttribute[directive=true][key.argument.name='key'] Identifier[name=/^(index|idx|i)$/]`,
                message: ":key по индексу ломает анимации и порядок. Используй id элемента.",
            },
        ],
    },

    images: {
        selectors: [
            {
                selector: `VElement[name='img'] > VStartTag${noAttr("loading")}`,
                message: '<img> без loading. Добавь loading="lazy" (или "eager" для первого экрана).',
            },
            {
                selector: `VElement[name='img'] > VStartTag${noAttr("alt")}`,
                message: '<img> без alt. Для декоративной картинки поставь alt="".',
            },
        ],
    },

    order: {
        rules: {
            "vue/block-order": ["error", { order: ["script", "template", "style"] }],
        },
    },

    a11y: {
        selectors: [
            {
                selector: `VElement[name=/^(button|a|router-?link)$/]${named} > VStartTag${noLabel}`,
                message: 'Кнопка/ссылка без названия (только иконка). Добавь aria-label="..." или alt у картинки.',
            },
            {
                selector: `VElement[name=/^(input|textarea|select)$/]:not(VElement[name='label'] VElement) > VStartTag${noLabel}${noAttr("id")}:not(:has(VAttribute[key.name='type'] > VLiteral[value=/^(hidden|submit|button)$/]))`,
                message: "Поле без подписи. Оберни в <label>, свяжи <label for> с id или добавь aria-label.",
            },
            {
                selector: `VElement[name='img'] > VStartTag${hasClick}`,
                message: "У <img> есть @click. Оберни картинку в <button> и повесь обработчик на него.",
            },
            {
                selector: `VElement[name=/^(div|span|li|p|h[1-6]|svg|section|td)$/] > VStartTag${hasClick}`,
                message: "@click на неинтерактивном теге. Используй <button> (или role + tabindex + @keydown).",
            },
        ],
    },

    html: {
        selectors: [
            {
                selector: `VElement[name='li'][parent.name!=/^(ul|ol|menu|template|transitiongroup|transition-group)$/i]`,
                message: "<li> должен лежать внутри <ul>/<ol> (или в <template>/TransitionGroup).",
            },
            {
                selector: `VElement[name='ul'] > VElement[rawName=/^[a-z][a-z0-9]*$/]:not([name=/^(li|template|slot|component)$/])`,
                message: "Внутри <ul> допустимы только <li> (и компоненты, которые рендерят <li>).",
            },
            {
                selector: `VElement[name='button'] > VStartTag${noAttr("type")}`,
                message: '<button> без type. Внутри <form> он станет submit. Поставь type="button".',
            },
        ],
    },

    tailwind: {
        selectors: [
            {
                selector: `VAttribute[directive=false][key.name='class'] > VLiteral[value=/${badClass}/]`,
                message: `Такого класса нет в Tailwind (${BAD_CLASSES.replaceAll("|", ", ")}).`,
            },
            {
                selector: `VAttribute[directive=true][key.argument.name='class'] Literal[value=/${badClass}/]`,
                message: `Такого класса нет в Tailwind (${BAD_CLASSES.replaceAll("|", ", ")}).`,
            },
        ],
    },

    // проверки для .ts файлов (не шаблонов)
    state: {
        tsSelectors: [
            {
                selector: `Program > VariableDeclaration > VariableDeclarator > CallExpression[callee.name=/^use[A-Za-z0-9]*Store$/]`,
                message: "Pinia-стор вызван на уровне модуля. Вызывай useXStore() внутри функции.",
            },
            {
                selector: `Program > ExportNamedDeclaration > VariableDeclaration > VariableDeclarator > CallExpression[callee.name=/^use[A-Za-z0-9]*Store$/]`,
                message: "Pinia-стор вызван на уровне модуля. Вызывай useXStore() внутри функции.",
            },
            {
                selector: `Program > VariableDeclaration > VariableDeclarator > CallExpression[callee.name=/^(ref|reactive|computed|shallowRef)$/]`,
                message: "Состояние на уровне модуля общее для всех (и опасно для Nuxt). Перенеси в Pinia или внутрь функции.",
            },
            {
                selector: `Program > ExportNamedDeclaration > VariableDeclaration > VariableDeclarator > CallExpression[callee.name=/^(ref|reactive|computed|shallowRef)$/]`,
                message: "Состояние на уровне модуля общее для всех (и опасно для Nuxt). Перенеси в Pinia или внутрь функции.",
            },
        ],
    },
};

// ── какие группы включены: CHECK=keys,images (по умолчанию все) ────────────
const enabled = (process.env.CHECK ?? Object.keys(groups).join(",")).split(",");

const vueRules = {};
const vueSelectors = [];
const tsSelectors = [];
for (const name of enabled) {
    const g = groups[name];
    if (!g) throw new Error(`Неизвестная проверка: ${name}. Доступны: ${Object.keys(groups).join(", ")}`);
    Object.assign(vueRules, g.rules);
    vueSelectors.push(...(g.selectors ?? []));
    tsSelectors.push(...(g.tsSelectors ?? []));
}
if (vueSelectors.length) vueRules["vue/no-restricted-syntax"] = ["warn", ...vueSelectors];

const tsRules = tsSelectors.length ? { "no-restricted-syntax": ["warn", ...tsSelectors] } : {};

export default [
    ...vue.configs["flat/base"],
    {
        files: ["**/*.vue"],
        languageOptions: { parserOptions: { parser: tsParser, sourceType: "module" } },
        rules: vueRules,
    },
    {
        files: ["src/**/*.ts"],
        ignores: ["**/*.d.ts"],
        languageOptions: { parser: tsParser, sourceType: "module" },
        rules: tsRules,
    },
];