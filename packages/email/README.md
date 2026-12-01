# @und-ui/email

Email-safe **UND UI**. Email clients (Outlook above all) ignore custom properties, `@layer`, `oklch()`
and `rem`, so this package resolves `@und-ui/tokens` at build time into hex colours and px lengths and
renders table-based HTML with inline styles.

## Snippets

```js
import { button, card } from '@und-ui/email';

const cta = button({ href: 'https://urnextdoor.com/events/42', label: 'RSVP', theme: 'kesar' });
const html = card({
  title: 'Diwali mela this Sunday',
  text: 'Stalls open at 5 pm in the community park.',
  html: cta,
  theme: 'kesar',
});
```

- `button({ href, label, theme?, mode?, variant?: 'solid' | 'outline', align?: 'left' | 'center' })` is
  a bulletproof button: a one-cell `role="presentation"` table whose cell carries the background (for
  Outlook) and a padded link that carries it everywhere else.
- `card({ title?, text?, html?, theme?, mode?, width? })` is a bordered one-cell table, up to 560px
  wide by default.
- `title`, `text` and `label` are HTML-escaped. `href` must be `http(s):`, `mailto:` or `tel:`;
  anything else throws. `html` is inserted as is: pass only trusted markup such as `button()` output,
  never user input.
- `emailTokens(theme, mode)` returns the resolved values (`color.accent`, `radius.card`, `space['4']`,
  `text.body.size`, …) for your own templates.

Themes: `ujala` (default), `kesar`, `neem`, `mitti`, `sutra`, `raat` (dark only). Modes: `light`
(default) and `dark`.

## Class CSS for inliners

`@und-ui/email/<theme>.css` has `.und-email-body`, `.und-email-card`, `.und-email-card__title`,
`.und-email-card__body`, `.und-email-button`, `.und-email-button--outline` and `.und-email-link`, with
the same hex and px values plus a `prefers-color-scheme: dark` block (Apple Mail and some others
honour it). Put it in a `<style>` block and run a CSS inliner such as juice before sending; keep the
tables for layout.

## Tests

`pnpm test` checks that every theme and mode resolves to hex colours and px lengths only, that button
and card text meet WCAG AA (4.5:1), that output is escaped and unsafe URLs are rejected, and that the
generated CSS has no custom properties, `@layer`, `oklch()` or `rem`.

## Licence

MIT.
