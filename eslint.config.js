// @ts-check
import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import lit from 'eslint-plugin-lit';
import wc from 'eslint-plugin-wc';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/**
 * Security policy (research 03 §6.4): no HTML-string sinks. Lit templates are
 * auto-escaped; anything else needs a reviewed exception.
 */
const noHtmlSinks = [
  {
    selector: 'AssignmentExpression[left.property.name=/^(innerHTML|outerHTML)$/]',
    message: 'Do not assign HTML strings. Use Lit templates or DOM APIs.',
  },
  {
    selector: "CallExpression[callee.property.name='insertAdjacentHTML']",
    message: 'insertAdjacentHTML is an HTML-string sink. Use Lit templates or DOM APIs.',
  },
  {
    selector:
      "CallExpression[callee.object.name='document'][callee.property.name=/^(write|writeln)$/]",
    message: 'document.write is banned.',
  },
  {
    selector: 'ImportDeclaration[source.value=/unsafe-html|unsafe-svg/]',
    message: 'unsafeHTML/unsafeSVG need a security review; do not use them in components.',
  },
];

export default defineConfig(
  globalIgnores([
    '**/dist/**',
    '**/node_modules/**',
    '**/.turbo/**',
    // apps/site build scratch (the staged library copy).
    '**/.cache/**',
    '**/coverage/**',
    '.artifacts/**',
    '**/src/generated/**',
    // Byte-exact generator output snapshots; checked by the tokens tests, not linted.
    'packages/tokens/test/__snapshots__/**',
    'native/**',
  ]),
  js.configs.recommended,
  tseslint.configs.strict,
  tseslint.configs.stylistic,
  {
    linterOptions: { reportUnusedDisableDirectives: 'error' },
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: { ...globals.browser },
    },
    rules: {
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-restricted-syntax': ['error', ...noHtmlSinks],
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  {
    files: ['packages/core/src/**/*.ts'],
    extends: [lit.configs['flat/recommended'], wc.configs['flat/recommended']],
    rules: {
      // UndElement.define() registers elements; the guard lives there.
      'wc/guard-define-call': 'off',
      // Components are hand-written with explicit property declarations.
      'lit/no-classfield-shadowing': 'error',
      // A strict style-src CSP blocks style attributes written by templates;
      // set dynamic values through the CSSOM (element.style.setProperty).
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'lit/directives/style-map.js',
              message: 'styleMap writes a style attribute (blocked by strict CSP). Use the CSSOM.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/test/**/*.{ts,tsx}', 'tests/src/**/*.ts'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
  {
    // Token generator: indexes fixed-length tuples (12 scale steps, RGB triples) under
    // noUncheckedIndexedAccess; lengths are asserted by the palette and DTCG tests.
    files: ['packages/tokens/src/**/*.ts', 'packages/tokens/scripts/**/*.ts'],
    rules: {
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },
  {
    files: ['**/*.{js,mjs,cjs}', '**/*.config.ts', 'tools/**', '**/scripts/**'],
    languageOptions: { globals: { ...globals.node } },
  },
);
