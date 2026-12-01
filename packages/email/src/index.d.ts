export type EmailTheme = 'ujala' | 'kesar' | 'neem' | 'mitti' | 'sutra' | 'raat';
export type EmailMode = 'light' | 'dark';

interface TextStyle {
  weight: string;
  size: string;
  lineHeight: string;
}

/** Email-safe values: hex colours and px lengths. */
export interface EmailTokens {
  color: {
    canvas: string;
    surface: string;
    subtle: string;
    text: string;
    textMuted: string;
    border: string;
    borderSubtle: string;
    accent: string;
    onAccent: string;
    accentText: string;
    link: string;
    danger: string;
    onDanger: string;
  };
  radius: { control: string; card: string };
  space: Record<'1' | '2' | '3' | '4' | '5' | '6' | '8', string>;
  border: string;
  fontFamily: { body: string; heading: string };
  text: { body: TextStyle; label: TextStyle; heading: TextStyle };
  weight: { semibold: string };
}

export const themes: readonly EmailTheme[];
export function escapeHtml(value: unknown): string;
export function emailTokens(theme?: EmailTheme, mode?: EmailMode): EmailTokens;

export interface ButtonOptions {
  /** http(s), mailto or tel only; anything else throws. */
  href: string;
  /** Plain text; escaped. */
  label: string;
  theme?: EmailTheme;
  mode?: EmailMode;
  variant?: 'solid' | 'outline';
  align?: 'left' | 'center';
}
export function button(options: ButtonOptions): string;

export interface CardOptions {
  /** Plain text; escaped. */
  title?: string;
  /** Plain text; escaped. */
  text?: string;
  /** Trusted HTML inserted as is (for example button() output). Never pass user input. */
  html?: string;
  theme?: EmailTheme;
  mode?: EmailMode;
  /** Maximum width in px. Default 560. */
  width?: number;
}
export function card(options: CardOptions): string;
