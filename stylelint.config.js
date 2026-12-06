// Stylelint for the CSS-only layer and placeholder stylesheets.
// Policy (research 03 §5.4, §6.1): logical properties only (RTL), and never
// remove the focus outline.
/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  // Generated token snapshots are byte-exact build output, checked by the tokens tests.
  ignoreFiles: [
    '**/dist/**',
    '**/node_modules/**',
    '**/coverage/**',
    'packages/tokens/test/__snapshots__/**',
    // Page templates use their own .tpl-<slug> scope (not und- BEM) and ship as authored.
    'packages/cli/templates/**',
  ],
  rules: {
    // BEM-style .und-block__element--modifier classes.
    'selector-class-pattern': [
      '^und-[a-z0-9]+(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$',
      { message: 'Use und- prefixed BEM classes (.und-block__element--modifier)' },
    ],
    // Private custom properties start with --_ (component internals).
    'custom-property-pattern': [
      '^(und-[a-z0-9-]+|_[a-z0-9-]+|color-und-[a-z0-9-]+|radius-und-[a-z0-9-]+)$',
      { message: 'Use --und-* for public and --_* for private custom properties' },
    ],
    'keyframes-name-pattern': '^und-[a-z0-9-]+$',
    'property-disallowed-list': [
      [
        'margin-left',
        'margin-right',
        'padding-left',
        'padding-right',
        'left',
        'right',
        'border-left',
        'border-right',
        'width',
        'height',
        'min-width',
        'min-height',
        'max-width',
        'max-height',
        'text-align-last',
      ],
      { message: 'Use logical properties (inline/block) so layouts mirror in RTL' },
    ],
    'declaration-property-value-disallowed-list': [
      {
        outline: ['/^none$/', '/^0$/'],
        'outline-width': ['/^0/'],
        'text-align': ['left', 'right'],
      },
      { message: 'Never remove focus outlines; use start/end for text-align' },
    ],
    // !important is reserved for the visually-hidden utility.
    'declaration-no-important': null,
    // Tailwind v4 at-rules in @und-ui/tailwind.
    'at-rule-no-unknown': [true, { ignoreAtRules: ['theme', 'plugin', 'utility', 'variant'] }],
    'import-notation': 'url',
  },
};
