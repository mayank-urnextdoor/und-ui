import type { EmailMode, EmailTheme, EmailTokens } from './index.js';

/** Resolved email-safe values (hex colours, px lengths) for every theme and mode. */
declare const tokens: Readonly<Record<EmailTheme, Readonly<Record<EmailMode, EmailTokens>>>>;
export default tokens;
